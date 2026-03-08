import { createBasicMutation } from '../common/useCommonMutation'
import { mediaService } from '@/services/MediaService'
import { MEDIA_QUERY_KEY } from './useUploadMedia'

export const useDeleteMedia = createBasicMutation<void, string>(
    'deleteMedia',
    (id: string) => mediaService.deleteMedia(id),
    [MEDIA_QUERY_KEY],
    'Media deleted successfully!',
    'Failed to delete media'
)
