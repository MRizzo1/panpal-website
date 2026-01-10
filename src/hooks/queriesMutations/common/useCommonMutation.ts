import OptimisticUpdateContext from '@/types/QuerieMutations/OptimisticUpdateContext.type'
import {
    useMutation,
    UseMutationOptions,
    useQueryClient,
} from '@tanstack/react-query'

export interface MutationConfig<TData, TVariables, TError = unknown> {
    /** Unique identifier for logging and debugging */
    mutationKey: string
    /** The mutation function that performs the API call */
    mutationFn: (variables: TVariables) => Promise<TData>
    /** Query keys to invalidate on success */
    invalidateKeys?: (readonly unknown[])[]
    /** English fallback for success message when translation key is missing */
    successMessage?: string
    /** English fallback for error message when translation key is missing */
    errorMessage?: string
    /** Enable optimistic updates */
    optimistic?: boolean
    /** Custom optimistic update function */
    onOptimisticUpdate?: (
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    /** Custom rollback function for optimistic updates */
    onOptimisticRollback?: (
        variables: TVariables,
        context: OptimisticUpdateContext<TData, TVariables, TError>,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    /** Additional success callback */
    onSuccessCallback?: (
        data: TData,
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
    /** Additional error callback */
    onErrorCallback?: (
        error: TError,
        variables: TVariables,
        queryClient: ReturnType<typeof useQueryClient>
    ) => void
}

/**
 * Factory function to create standardized mutation hooks with common patterns:
 * - Automatic success/error notifications
 * - Query invalidation
 * - Optimistic updates support
 * - Consistent logging
 * - i18n support
 */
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

            // Optimistic update if enabled
            onMutate: config.optimistic
                ? async (variables: TVariables) => {
                      // Cancel outgoing refetches for affected queries
                      if (config.invalidateKeys) {
                          await Promise.all(
                              config.invalidateKeys.map((queryKey) =>
                                  queryClient.cancelQueries({ queryKey })
                              )
                          )
                      }

                      // Snapshot previous data for rollback
                      const previousData = config.invalidateKeys
                          ? config.invalidateKeys.map((queryKey) => ({
                                queryKey,
                                data: queryClient.getQueriesData({ queryKey }),
                            }))
                          : []

                      // Apply custom optimistic update
                      if (config.onOptimisticUpdate) {
                          config.onOptimisticUpdate(variables, queryClient)
                      }

                      return { previousData }
                  }
                : undefined,

            // Success handler
            onSuccess: (
                data: TData,
                variables: TVariables,
                context:
                    | OptimisticUpdateContext<TData, TVariables, TError>
                    | undefined
            ) => {
                // Invalidate specified query keys
                if (config.invalidateKeys) {
                    config.invalidateKeys.forEach((queryKey) => {
                        queryClient.invalidateQueries({ queryKey })
                    })
                }

                // Show success notification
                if (config.successMessage) {
                    // TODO: Show success notification
                }

                // Custom success callback
                if (config.onSuccessCallback) {
                    config.onSuccessCallback(data, variables, queryClient)
                }
            },

            // Error handler
            onError: (
                error: TError,
                variables: TVariables,
                context:
                    | OptimisticUpdateContext<TData, TVariables, TError>
                    | undefined
            ) => {
                // Rollback optimistic updates
                if (config.optimistic && context?.previousData) {
                    if (config.onOptimisticRollback) {
                        config.onOptimisticRollback(
                            variables,
                            context,
                            queryClient
                        )
                    } else {
                        // Default rollback: restore all previous data
                        context.previousData.forEach(({ queryKey, data }) => {
                            data.forEach(([key, value]) => {
                                queryClient.setQueryData(key, value)
                            })
                        })
                    }
                }

                // Show error notification
                if (config.errorMessage) {
                    // TODO: Show error notification
                }

                // Custom error callback
                if (config.onErrorCallback) {
                    config.onErrorCallback(error, variables, queryClient)
                }
            },

            // Always refetch after mutation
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

/**
 * Simplified factory for basic CRUD mutations
 */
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

/**
 * Factory for mutations with optimistic updates
 */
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
