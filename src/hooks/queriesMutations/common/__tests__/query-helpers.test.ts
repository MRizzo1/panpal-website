import { describe, expect, it } from 'vitest'

import FetchError from '@/lib/httpClient/classes/FetchError'

import { retryFun, stable } from '../query-helpers'

const fetchError = (status: number) =>
    new FetchError(
        `HTTP ${status}`,
        status,
        'status',
        new Response(null, { status })
    )

describe('retryFun', () => {
    it.each([400, 401, 403, 404, 422])(
        'does not retry a %i response',
        (status) => {
            expect(retryFun(0, fetchError(status))).toBe(false)
        }
    )

    it('does not retry a 503 response', () => {
        expect(retryFun(0, fetchError(503))).toBe(false)
    })

    it.each([500, 502, 504])(
        'retries a %i response up to 3 times',
        (status) => {
            expect(retryFun(0, fetchError(status))).toBe(true)
            expect(retryFun(2, fetchError(status))).toBe(true)
            expect(retryFun(3, fetchError(status))).toBe(false)
        }
    )

    it('uses the error status when there is no response', () => {
        const networkError = new FetchError('Network error', 0, 'Network Error')

        expect(retryFun(0, networkError)).toBe(true)
        expect(retryFun(3, networkError)).toBe(false)
    })

    it('retries non-fetch errors up to 3 times', () => {
        expect(retryFun(0, new Error('boom'))).toBe(true)
        expect(retryFun(3, new Error('boom'))).toBe(false)
    })
})

describe('stable', () => {
    it('returns a deep copy with the same shape', () => {
        const input = { page: 1, filter: { status: 'PENDING' } }
        const result = stable(input)

        expect(result).toEqual(input)
        expect(result).not.toBe(input)
        expect(result.filter).not.toBe(input.filter)
    })

    it('drops undefined values', () => {
        expect(stable({ page: 1, status: undefined })).toEqual({ page: 1 })
    })

    it('returns an empty object for null or undefined', () => {
        expect(stable(undefined)).toEqual({})
        expect(stable(null)).toEqual({})
    })
})
