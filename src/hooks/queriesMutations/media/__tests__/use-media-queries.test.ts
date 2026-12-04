import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { mediaService } from '@/lib/services/MediaService'
import { buildMedia, buildMediaList } from '@/test/factories/media'
import {
    createQueryWrapper,
    createTestQueryClient,
} from '@/test/helpers/createTestQueryClient'

import { MEDIA_LIST_QUERY_KEY } from '../constants'
import { useListMedia } from '../use-media-queries'

vi.mock('@/lib/services/MediaService', () => ({
    mediaService: { listMedia: vi.fn() },
}))

const listMedia = vi.mocked(mediaService.listMedia)

describe('useListMedia', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('returns the media list from the service', async () => {
        const list = buildMediaList()
        listMedia.mockResolvedValue(list)

        const { result } = renderHook(() => useListMedia(), {
            wrapper: createQueryWrapper(),
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(result.current.data).toEqual(list)
        expect(listMedia).toHaveBeenCalledWith(undefined)
    })

    it('passes filters to the service and includes them in the query key', async () => {
        listMedia.mockResolvedValue(buildMediaList())
        const queryClient = createTestQueryClient()
        const params = { page: 2, status: 'COMPLETED' as const }

        const { result } = renderHook(() => useListMedia(params), {
            wrapper: createQueryWrapper(queryClient),
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(listMedia).toHaveBeenCalledWith(params)
        expect(
            queryClient.getQueryData([...MEDIA_LIST_QUERY_KEY, params])
        ).toBeDefined()
    })

    it('exposes service errors', async () => {
        listMedia.mockRejectedValue(new Error('HTTP 500'))

        const { result } = renderHook(() => useListMedia(), {
            wrapper: createQueryWrapper(),
        })

        await waitFor(() => expect(result.current.isError).toBe(true))
        expect(result.current.error).toEqual(new Error('HTTP 500'))
    })

    it('polls every 5 seconds while any media is pending', async () => {
        vi.useFakeTimers({ shouldAdvanceTime: true })
        listMedia.mockResolvedValue(
            buildMediaList([
                buildMedia({ id: '1', status: 'COMPLETED' }),
                buildMedia({ id: '2', status: 'PENDING' }),
            ])
        )

        const { result } = renderHook(() => useListMedia(), {
            wrapper: createQueryWrapper(),
        })
        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(listMedia).toHaveBeenCalledTimes(1)

        await vi.advanceTimersByTimeAsync(5000)

        await waitFor(() => expect(listMedia).toHaveBeenCalledTimes(2))
    })

    it('stops polling once nothing is pending', async () => {
        vi.useFakeTimers({ shouldAdvanceTime: true })
        listMedia.mockResolvedValue(
            buildMediaList([buildMedia({ status: 'COMPLETED' })])
        )

        const { result } = renderHook(() => useListMedia(), {
            wrapper: createQueryWrapper(),
        })
        await waitFor(() => expect(result.current.isSuccess).toBe(true))

        await vi.advanceTimersByTimeAsync(15000)

        expect(listMedia).toHaveBeenCalledTimes(1)
    })
})
