import React from 'react'
import { retryFun, stable } from '@/lib/commonFunctions'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { anyObj } from '@/types/common.type'

/**
 * Fully flexible hook factory.
 * - You pass any params object (or undefined) and a queryFn that calls your service
 *   with its natural signature.
 * - Key is stable(params) by default, or stable(keySelector(params)) if provided.
 * - Use keySelector to specify which params should trigger re-fetches.
 *   Params not in the key will still be passed to queryFn but won't cause re-fetches.
 */
export function createQueryHook<
    TData,
    TParams extends anyObj | undefined = undefined,
>(
    keyPrefix: string,
    queryFn: (params: TParams) => Promise<TData>,
    keySelector?: (params: TParams) => Partial<TParams>
) {
    return function useQueryGeneric(
        params: TParams,
        options?: Omit<
            UseQueryOptions<TData, unknown, TData, readonly [string, anyObj]>,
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
