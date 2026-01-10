export default interface FetchOptions extends RequestInit {
    params?: Record<string, unknown>
    withCredentials?: boolean
    timeout?: number
    paramsSerializer?: (params: Record<string, unknown>) => string
    signal?: AbortSignal
    responseType?: 'json' | 'text' | 'blob' | 'arraybuffer' | 'formdata'
}
