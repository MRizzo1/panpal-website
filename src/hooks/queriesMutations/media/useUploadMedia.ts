import { createBasicMutation } from '../common/useCommonMutation'
import { mediaService } from '@/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'

export const MEDIA_QUERY_KEY = ['media'] as const

export const useUploadMedia = createBasicMutation<MediaResponse, File>(
    'uploadMedia',
    (file: File) => mediaService.uploadMedia(file),
    [MEDIA_QUERY_KEY],
    'Media uploaded successfully!',
    'Failed to upload media'
)
