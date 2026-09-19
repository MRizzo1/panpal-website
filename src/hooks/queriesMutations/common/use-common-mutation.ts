import {
    useMutation,
    UseMutationOptions,
    useQueryClient,
} from '@tanstack/react-query'

import type OptimisticUpdateContext from '@/types/QueryMutations/OptimisticUpdateContext.type'

export interface MutationConfig<TData, TVariables, TError = unknown> {
    mutationKey: string
    mutationFn: (variables: TVariables) => Promise<TData>
    invalidateKeys?: (readonly unknown[])[]
    successMessage?: string
    errorMessage?: string
    optimistic?: boolean
    onOptimisticUpdate?: (
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    onOptimisticRollback?: (
        variables: TVariables,
        context: OptimisticUpdateContext<TData, TVariables, TError>,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    onSuccessCallback?: (
        data: TData,
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    onErrorCallback?: (
        error: TError,
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
}

export function createMutationHook<TData, TVariables, TError = unknown>(
    config: MutationConfig<TData, TVariables, TError>
) {
    return function useMutationGeneric(
        options?: Omit<
            UseMutationOptions<
                TData,
                TError,
                TVariables,
                OptimisticUpdateContext<TData, TVariables, TError>
            >,
            'mutationFn' | 'onSuccess' | 'onError' | 'onMutate' | 'onSettled'
        >
    ) {
        const queryClient = useQueryClient()

        return useMutation<
            TData,
            TError,
            TVariables,
            OptimisticUpdateContext<TData, TVariables, TError>
        >({
            mutationFn: config.mutationFn,

            onMutate: config.optimistic
                ? async (variables: TVariables) => {
                      if (config.invalidateKeys) {
                          await Promise.all(
                              config.invalidateKeys.map((queryKey) =>
                                  queryClient.cancelQueries({ queryKey })
                              )
                          )
                      }

                      const previousData = config.invalidateKeys
                          ? config.invalidateKeys.map((queryKey) => ({
                                queryKey,
                                data: queryClient.getQueriesData({ queryKey }),
                            }))
                          : []

                      if (config.onOptimisticUpdate) {
                          config.onOptimisticUpdate(variables, queryClient)
                      }

                      return { previousData }
                  }
                : undefined,

            onSuccess: (
                data: TData,
                variables: TVariables,
                _context:
                    | OptimisticUpdateContext<TData, TVariables, TError>
                    | undefined
            ) => {
                if (config.invalidateKeys) {
                    config.invalidateKeys.forEach((queryKey) => {
                        queryClient.invalidateQueries({ queryKey })
                    })
                }

                if (config.successMessage) {
                    // TODO: Show success notification
                }

                if (config.onSuccessCallback) {
                    config.onSuccessCallback(data, variables, queryClient)
                }
            },

            onError: (
                error: TError,
                variables: TVariables,
                context:
                    | OptimisticUpdateContext<TData, TVariables, TError>
                    | undefined
            ) => {
                if (config.optimistic && context?.previousData) {
                    if (config.onOptimisticRollback) {
                        config.onOptimisticRollback(
                            variables,
                            context,
                            queryClient
                        )
                    } else {
                        context.previousData.forEach(({ data }) => {
                            data.forEach(([key, value]) => {
                                queryClient.setQueryData(key, value)
                            })
                        })
                    }
                }

                if (config.errorMessage) {
                    // TODO: Show error notification
                }

                if (config.onErrorCallback) {
                    config.onErrorCallback(error, variables, queryClient)
                }
            },

            onSettled: () => {
                if (config.invalidateKeys) {
                    config.invalidateKeys.forEach((queryKey) => {
                        queryClient.invalidateQueries({ queryKey })
                    })
                }
            },

            ...options,
        })
    }
}

export function createBasicMutation<TData, TVariables>(
    mutationKey: string,
    mutationFn: (variables: TVariables) => Promise<TData>,
    invalidateKeys?: (readonly unknown[])[],
    successMessage?: string,
    errorMessage?: string
) {
    return createMutationHook({
        mutationKey,
        mutationFn,
        invalidateKeys,
        successMessage,
        errorMessage,
    })
}

export function createOptimisticMutation<TData, TVariables>(
    mutationKey: string,
    mutationFn: (variables: TVariables) => Promise<TData>,
    invalidateKeys: (readonly unknown[])[],
    onOptimisticUpdate: (
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void,
    successMessage?: string,
    errorMessage?: string,
    onOptimisticRollback?: (
        variables: TVariables,
        context: OptimisticUpdateContext<TData, TVariables, unknown>,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
) {
    return createMutationHook({
        mutationKey,
        mutationFn,
        invalidateKeys,
        optimistic: true,
        onOptimisticUpdate,
        onOptimisticRollback,
        successMessage,
        errorMessage,
    })
}
