import { createBasicMutation } from '../common/use-common-mutation'
import { mediaService } from '@/lib/services/MediaService'
import { MEDIA_QUERY_KEY } from './constants'

export const useDeleteMedia = createBasicMutation<void, string>(
    'deleteMedia',
    (id: string) => mediaService.deleteMedia(id),
    [MEDIA_QUERY_KEY],
    'Media deleted successfully!',
    'Failed to delete media'
)
