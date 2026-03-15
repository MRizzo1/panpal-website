import { useQuery } from '@tanstack/react-query'
import { mediaService } from '@/services/MediaService'
import ListMediaParams from '@/types/Media/ListMediaParams.type'

export const MEDIA_LIST_QUERY_KEY = ['media', 'list'] as const

export function useListMedia(params?: ListMediaParams) {
    return useQuery({
        queryKey: [...MEDIA_LIST_QUERY_KEY, params],
        queryFn: () => mediaService.listMedia(params),
        refetchInterval: (query) => {
            const data = query.state.data
            if (data?.medias.some((m) => m.status === 'PENDING')) {
                return 5000
            }
            return false
        },
    })
}
