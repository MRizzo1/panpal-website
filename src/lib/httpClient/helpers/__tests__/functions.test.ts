import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import FetchError from '../../classes/FetchError'
import { httpClient } from '../functions'

const fetchMock = vi.fn<typeof fetch>()

const jsonResponse = (body: unknown, init: ResponseInit = {}) =>
    new Response(JSON.stringify(body), {
        status: 200,
        headers: { 'content-type': 'application/json' },
        ...init,
    })

const lastRequest = () => {
    const [url, init] = fetchMock.mock.calls.at(-1)!
    return { url: String(url), init: init! }
}

beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
    fetchMock.mockReset()
    vi.unstubAllGlobals()
    vi.useRealTimers()
})

describe('httpClient', () => {
    describe('request building', () => {
        it('sends JSON with credentials by default', async () => {
            fetchMock.mockResolvedValue(jsonResponse({ ok: true }))

            await httpClient.post('/api/media', { title: 'Pasta' })

            const { url, init } = lastRequest()
            expect(url).toBe('/api/media')
            expect(init.method).toBe('POST')
            expect(init.body).toBe(JSON.stringify({ title: 'Pasta' }))
            expect(init.credentials).toBe('include')
            expect(init.headers).toMatchObject({
                'Content-Type': 'application/json',
            })
        })

        it('does not set Content-Type for FormData bodies', async () => {
            fetchMock.mockResolvedValue(jsonResponse({ id: '1' }))
            const formData = new FormData()
            formData.append('file', new Blob(['img']), 'dish.png')

            await httpClient.post('/api/media/upload', formData)

            const { init } = lastRequest()
            expect(init.body).toBe(formData)
            expect(init.headers).not.toHaveProperty('Content-Type')
        })

        it('uses same-origin credentials when withCredentials is false', async () => {
            fetchMock.mockResolvedValue(jsonResponse({}))

            await httpClient.get('/api/media', { withCredentials: false })

            expect(lastRequest().init.credentials).toBe('same-origin')
        })

        it('merges custom headers', async () => {
            fetchMock.mockResolvedValue(jsonResponse({}))

            await httpClient.get('/api/media', {
                headers: { Authorization: 'Bearer token' },
            })

            expect(lastRequest().init.headers).toMatchObject({
                Authorization: 'Bearer token',
                'Content-Type': 'application/json',
            })
        })
    })

    describe('query params', () => {
        it('serializes primitives, arrays and objects and skips empty values', async () => {
            fetchMock.mockResolvedValue(jsonResponse({}))

            await httpClient.get('/api/media', {
                params: {
                    page: 2,
                    tags: ['pasta', 'quick'],
                    filter: { status: 'PENDING' },
                    empty: undefined,
                    nothing: null,
                },
            })

            const url = new URL(lastRequest().url, 'http://localhost')
            expect(url.searchParams.get('page')).toBe('2')
            expect(url.searchParams.getAll('tags')).toEqual(['pasta', 'quick'])
            expect(url.searchParams.get('filter')).toBe('{"status":"PENDING"}')
            expect(url.searchParams.has('empty')).toBe(false)
            expect(url.searchParams.has('nothing')).toBe(false)
        })

        it('appends to a URL that already has a query string', async () => {
            fetchMock.mockResolvedValue(jsonResponse({}))

            await httpClient.get('/api/media?page=1', { params: { size: 10 } })

            expect(lastRequest().url).toBe('/api/media?page=1&size=10')
        })

        it('uses a custom paramsSerializer when given', async () => {
            fetchMock.mockResolvedValue(jsonResponse({}))

            await httpClient.get('/api/media', {
                params: { page: 1 },
                paramsSerializer: () => 'custom=yes',
            })

            expect(lastRequest().url).toBe('/api/media?custom=yes')
        })
    })

    describe('responses', () => {
        it('returns parsed JSON with status metadata', async () => {
            fetchMock.mockResolvedValue(
                jsonResponse({ id: '1' }, { status: 201 })
            )

            const response = await httpClient.post('/api/media', {})

            expect(response.data).toEqual({ id: '1' })
            expect(response.status).toBe(201)
        })

        it('returns null data for a 204 response', async () => {
            fetchMock.mockResolvedValue(new Response(null, { status: 204 }))

            const response = await httpClient.delete('/api/media/1')

            expect(response.data).toBeNull()
        })

        it('returns text when responseType is text', async () => {
            fetchMock.mockResolvedValue(new Response('plain body'))

            const response = await httpClient.get('/api/health', {
                responseType: 'text',
            })

            expect(response.data).toBe('plain body')
        })
    })

    describe('errors', () => {
        it('throws a FetchError with the parsed JSON body on non-OK status', async () => {
            fetchMock.mockResolvedValue(
                jsonResponse(
                    { error: 'Not found' },
                    { status: 404, statusText: 'Not Found' }
                )
            )

            const error = await httpClient.get('/api/media/x').catch((e) => e)

            expect(error).toBeInstanceOf(FetchError)
            expect(error.status).toBe(404)
            expect(error.message).toBe('HTTP 404: Not Found')
            expect(error.data).toEqual({ error: 'Not found' })
        })

        it('falls back to the text body when the error is not JSON', async () => {
            fetchMock.mockResolvedValue(
                new Response('Bad gateway', { status: 502 })
            )

            const error = await httpClient.get('/api/media').catch((e) => e)

            expect(error.status).toBe(502)
            expect(error.data).toBe('Bad gateway')
        })

        it('wraps network failures in a FetchError with status 0', async () => {
            fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))

            const error = await httpClient.get('/api/media').catch((e) => e)

            expect(error).toBeInstanceOf(FetchError)
            expect(error.status).toBe(0)
            expect(error.statusText).toBe('Network Error')
            expect(error.message).toBe('Failed to fetch')
        })

        it('aborts and throws when the timeout elapses', async () => {
            vi.useFakeTimers()
            fetchMock.mockImplementation(
                (_url, init) =>
                    new Promise((_resolve, reject) => {
                        init?.signal?.addEventListener('abort', () =>
                            reject(new Error('Aborted'))
                        )
                    })
            )

            const request = httpClient
                .get('/api/media', { timeout: 1000 })
                .catch((e) => e)
            await vi.advanceTimersByTimeAsync(1000)
            const error = await request

            expect(error).toBeInstanceOf(FetchError)
            expect(error.status).toBe(0)
        })

        it('aborts when the caller signal is aborted', async () => {
            const controller = new AbortController()
            fetchMock.mockImplementation(
                (_url, init) =>
                    new Promise((_resolve, reject) => {
                        init?.signal?.addEventListener('abort', () =>
                            reject(new Error('Aborted'))
                        )
                    })
            )

            const request = httpClient
                .get('/api/media', { signal: controller.signal })
                .catch((e) => e)
            controller.abort()
            const error = await request

            expect(error).toBeInstanceOf(FetchError)
            expect(error.message).toBe('Aborted')
        })
    })
})
