export default class FetchError<TData> extends Error {
    public status: number
    public statusText: string
    public response?: Response
    public data?: TData

    constructor(
        message: string,
        status: number,
        statusText: string,
        response?: Response,
        data?: TData
    ) {
        super(message)
        this.name = 'FetchError'
        this.status = status
        this.statusText = statusText
        this.response = response
        this.data = data
    }
}
