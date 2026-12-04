import { beforeEach, describe, expect, it, vi } from 'vitest'

import { httpClient } from '@/lib/httpClient'
import { buildFetchResponse } from '@/test/factories/fetch-response'
import { buildMedia, buildMediaList } from '@/test/factories/media'

import { MediaService } from '../MediaService'

vi.mock('@/lib/httpClient', () => ({
    httpClient: {
        get: vi.fn(),
        post: vi.fn(),
        delete: vi.fn(),
    },
}))

const http = vi.mocked(httpClient)

describe('MediaService', () => {
    let service: MediaService

    beforeEach(() => {
        vi.clearAllMocks()
        service = new MediaService()
    })

    describe('listMedia', () => {
        it('calls the base URL when no params are given', async () => {
            const list = buildMediaList()
            http.get.mockResolvedValue(buildFetchResponse(list))

            const result = await service.listMedia()

            expect(http.get).toHaveBeenCalledWith('/api/media')
            expect(result).toEqual(list)
        })

        it('serializes every filter into the query string', async () => {
            http.get.mockResolvedValue(buildFetchResponse(buildMediaList()))

            await service.listMedia({
                page: 0,
                size: 20,
                status: 'PENDING',
                minScore: 0,
                maxScore: 5,
                isDangerous: false,
            })

            const url = new URL(http.get.mock.calls[0][0], 'http://localhost')
            expect(url.pathname).toBe('/api/media')
            expect(Object.fromEntries(url.searchParams)).toEqual({
                page: '0',
                size: '20',
                status: 'PENDING',
                minScore: '0',
                maxScore: '5',
                isDangerous: 'false',
            })
        })

        it('omits filters that are not set', async () => {
            http.get.mockResolvedValue(buildFetchResponse(buildMediaList()))

            await service.listMedia({ page: 1 })

            expect(http.get).toHaveBeenCalledWith('/api/media?page=1')
        })
    })

    describe('uploadMedia', () => {
        it('posts the file as multipart form data', async () => {
            const media = buildMedia({ status: 'PENDING' })
            http.post.mockResolvedValue(buildFetchResponse(media))
            const file = new File(['img'], 'dish.png', { type: 'image/png' })

            const result = await service.uploadMedia(file)

            const [url, body] = http.post.mock.calls[0]
            expect(url).toBe('/api/media/upload')
            expect(body).toBeInstanceOf(FormData)
            expect((body as FormData).get('file')).toBe(file)
            expect(result).toEqual(media)
        })
    })

    describe('getMedia', () => {
        it('fetches a single media item by id', async () => {
            const media = buildMedia({ id: 'abc' })
            http.get.mockResolvedValue(buildFetchResponse(media))

            const result = await service.getMedia('abc')

            expect(http.get).toHaveBeenCalledWith('/api/media/abc')
            expect(result).toEqual(media)
        })
    })

    describe('reanalyzeMedia', () => {
        it('posts to the analyze endpoint', async () => {
            const media = buildMedia({ id: 'abc', status: 'PENDING' })
            http.post.mockResolvedValue(buildFetchResponse(media))

            const result = await service.reanalyzeMedia('abc')

            expect(http.post).toHaveBeenCalledWith('/api/media/abc/analyze')
            expect(result).toEqual(media)
        })
    })

    describe('deleteMedia', () => {
        it('sends a delete request for the media id', async () => {
            http.delete.mockResolvedValue(buildFetchResponse(null, 204))

            await expect(service.deleteMedia('abc')).resolves.toBeUndefined()
            expect(http.delete).toHaveBeenCalledWith('/api/media/abc')
        })
    })

    it('propagates httpClient errors to the caller', async () => {
        const error = new Error('HTTP 500')
        http.get.mockRejectedValue(error)

        await expect(service.getMedia('abc')).rejects.toBe(error)
    })
})
