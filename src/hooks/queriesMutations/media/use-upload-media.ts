import { createBasicMutation } from '../common/use-common-mutation'
import { mediaService } from '@/lib/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'
import { MEDIA_QUERY_KEY } from './constants'

export const useUploadMedia = createBasicMutation<MediaResponse, File>(
    'uploadMedia',
    (file: File) => mediaService.uploadMedia(file),
    [MEDIA_QUERY_KEY],
    'Media uploaded successfully!',
    'Failed to upload media'
)
