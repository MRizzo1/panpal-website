import { createBasicMutation } from '../common/use-common-mutation'
import { mediaService } from '@/lib/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'
import { MEDIA_QUERY_KEY } from './constants'

export const useReanalyzeMedia = createBasicMutation<MediaResponse, string>(
    'reanalyzeMedia',
    (id: string) => mediaService.reanalyzeMedia(id),
    [MEDIA_QUERY_KEY],
    'Re-analysis triggered!',
    'Failed to re-analyze media'
)
