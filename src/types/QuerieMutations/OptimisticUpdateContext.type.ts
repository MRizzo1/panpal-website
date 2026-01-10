export default interface OptimisticUpdateContext<TData, TVariables, TError> {
    previousData: Array<{
        queryKey: readonly unknown[]
        data: Array<[readonly unknown[], unknown]>
    }>
    rollbackData?: TData
    variables?: TVariables
}
