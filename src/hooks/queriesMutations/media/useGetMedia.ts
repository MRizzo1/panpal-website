import { createQueryHook } from '../common/useCommonQuery'
import { mediaService } from '@/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'

export const useGetMedia = createQueryHook<
    MediaResponse,
    { id: string } | undefined
>('media', (params) => mediaService.getMedia(params!.id))
