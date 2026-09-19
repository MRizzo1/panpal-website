import { createQueryHook } from '../common/use-common-query'
import { mediaService } from '@/lib/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'

export const useGetMedia = createQueryHook<
    MediaResponse,
    { id: string } | undefined
>('media', (params) => mediaService.getMedia(params!.id))
