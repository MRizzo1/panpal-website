import { createBasicMutation } from '../common/use-common-mutation'
import { mediaService } from '@/lib/services/MediaService'

import type MediaResponse from '@/types/Media/MediaResponse.type'

import { MEDIA_QUERY_KEY } from './constants'

export const useUploadMedia = createBasicMutation<MediaResponse, File>(
    'uploadMedia',
    (file: File) => mediaService.uploadMedia(file),
    [MEDIA_QUERY_KEY],
    'Media uploaded successfully!',
    'Failed to upload media'
)

export const useDeleteMedia = createBasicMutation<void, string>(
    'deleteMedia',
    (id: string) => mediaService.deleteMedia(id),
    [MEDIA_QUERY_KEY],
    'Media deleted successfully!',
    'Failed to delete media'
)

export const useReanalyzeMedia = createBasicMutation<MediaResponse, string>(
    'reanalyzeMedia',
    (id: string) => mediaService.reanalyzeMedia(id),
    [MEDIA_QUERY_KEY],
    'Re-analysis triggered!',
    'Failed to re-analyze media'
)
