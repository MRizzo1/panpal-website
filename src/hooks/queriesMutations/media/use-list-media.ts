import { useQuery } from '@tanstack/react-query'

import { mediaService } from '@/lib/services/MediaService'

import type ListMediaParams from '@/types/Media/ListMediaParams.type'

import { MEDIA_LIST_QUERY_KEY } from './constants'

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
