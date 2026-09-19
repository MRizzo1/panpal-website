import React from 'react'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

import type { AnyObject } from '@/types/common.type'

import { retryFun, stable } from './query-helpers'

export function createQueryHook<
    TData,
    TParams extends AnyObject | undefined = undefined,
>(
    keyPrefix: string,
    queryFn: (params: TParams) => Promise<TData>,
    keySelector?: (params: TParams) => Partial<TParams>
) {
    return function useQueryGeneric(
        params: TParams,
        options?: Omit<
            UseQueryOptions<
                TData,
                unknown,
                TData,
                readonly [string, AnyObject]
            >,
            'queryKey' | 'queryFn'
        >
    ) {
        const keyParams = keySelector ? keySelector(params) : params
        const keyPart = React.useMemo(
            () => stable(keyParams ?? {}),
            [keyParams]
        )

        return useQuery({
            queryKey: [keyPrefix, keyPart] as const,
            queryFn: () => queryFn(params),
            retry: retryFun,
            staleTime: 60_000 * 5,
            ...options,
        })
    }
}
