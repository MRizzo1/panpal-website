import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { mediaService } from '@/lib/services/MediaService'
import { buildMedia } from '@/test/factories/media'
import {
    createQueryWrapper,
    createTestQueryClient,
} from '@/test/helpers/createTestQueryClient'

import { MEDIA_QUERY_KEY } from '../constants'
import { useDeleteMedia, useUploadMedia } from '../use-media-mutations'

vi.mock('@/lib/services/MediaService', () => ({
    mediaService: {
        uploadMedia: vi.fn(),
        deleteMedia: vi.fn(),
    },
}))

const service = vi.mocked(mediaService)

const setup = <T>(useHook: () => T) => {
    const queryClient = createTestQueryClient()
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries')
    const { result } = renderHook(useHook, {
        wrapper: createQueryWrapper(queryClient),
    })

    return { result, invalidateQueries }
}

describe('useUploadMedia', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('uploads the file and returns the created media', async () => {
        const media = buildMedia({ status: 'PENDING' })
        service.uploadMedia.mockResolvedValue(media)
        const file = new File(['img'], 'dish.png', { type: 'image/png' })
        const { result } = setup(() => useUploadMedia())

        await act(() => result.current.mutateAsync(file))

        expect(service.uploadMedia).toHaveBeenCalledWith(file)
        await waitFor(() => expect(result.current.data).toEqual(media))
    })

    it('invalidates the media cache after a successful upload', async () => {
        service.uploadMedia.mockResolvedValue(buildMedia())
        const { result, invalidateQueries } = setup(() => useUploadMedia())

        await act(() => result.current.mutateAsync(new File([''], 'a.png')))

        expect(invalidateQueries).toHaveBeenCalledWith({
            queryKey: MEDIA_QUERY_KEY,
        })
    })

    it('exposes the error and still refreshes the cache when upload fails', async () => {
        service.uploadMedia.mockRejectedValue(new Error('HTTP 413'))
        const { result, invalidateQueries } = setup(() => useUploadMedia())

        act(() => result.current.mutate(new File([''], 'big.png')))

        await waitFor(() => expect(result.current.isError).toBe(true))
        expect(result.current.error).toEqual(new Error('HTTP 413'))
        expect(invalidateQueries).toHaveBeenCalledWith({
            queryKey: MEDIA_QUERY_KEY,
        })
    })
})

describe('useDeleteMedia', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('deletes the media by id and invalidates the media cache', async () => {
        service.deleteMedia.mockResolvedValue(undefined)
        const { result, invalidateQueries } = setup(() => useDeleteMedia())

        await act(() => result.current.mutateAsync('media-1'))

        expect(service.deleteMedia).toHaveBeenCalledWith('media-1')
        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(invalidateQueries).toHaveBeenCalledWith({
            queryKey: MEDIA_QUERY_KEY,
        })
    })

    it('exposes the error when delete fails', async () => {
        service.deleteMedia.mockRejectedValue(new Error('HTTP 404'))
        const { result } = setup(() => useDeleteMedia())

        act(() => result.current.mutate('missing'))

        await waitFor(() => expect(result.current.isError).toBe(true))
        expect(result.current.error).toEqual(new Error('HTTP 404'))
    })
})
