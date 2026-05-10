export default interface OptimisticUpdateContext<TData, TVariables, _TError> {
    previousData: Array<{
        queryKey: readonly unknown[]
        data: Array<[readonly unknown[], unknown]>
    }>
    rollbackData?: TData
    variables?: TVariables
}
