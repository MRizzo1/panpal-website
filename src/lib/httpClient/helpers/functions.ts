import FetchOptions from '@/types/Fetch/FetchOptions.type'
import FetchError from '../classes/FetchError'
import FetchResponse from '@/types/Fetch/FetchResponse.type'

/**
 * Convert params object to URLSearchParams with custom serializer support
 */
function buildQueryString(
    params: Record<string, unknown>,
    paramsSerializer?: (params: Record<string, unknown>) => string
): string {
    // Use custom serializer if provided
    if (paramsSerializer) {
        return paramsSerializer(params)
    }

    const searchParams = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            if (Array.isArray(value)) {
                // Handle arrays - can be customized based on needs
                value.forEach((item) => searchParams.append(key, String(item)))
            } else if (typeof value === 'object') {
                // Handle nested objects by JSON stringifying them
                searchParams.append(key, JSON.stringify(value))
            } else {
                searchParams.append(key, String(value))
            }
        }
    })

    return searchParams.toString()
}

/**
 * Create a fetch request with timeout and abort support
 */
async function fetchWithTimeout(
    url: string,
    options: RequestInit,
    timeout?: number,
    userSignal?: AbortSignal
): Promise<Response> {
    // If no timeout and user provided signal, use it directly
    if (!timeout && userSignal) {
        return fetch(url, { ...options, signal: userSignal })
    }

    // If no timeout and no user signal, use fetch directly
    if (!timeout && !userSignal) {
        return fetch(url, options)
    }

    // Create a controller for timeout
    const timeoutController = new AbortController()
    const timeoutId = setTimeout(() => timeoutController.abort(), timeout)

    // If user provided a signal, we need to combine both signals
    let combinedSignal = timeoutController.signal

    if (userSignal) {
        // Create a combined abort controller that responds to both signals
        const combinedController = new AbortController()

        const abortHandler = () => {
            combinedController.abort()
            clearTimeout(timeoutId)
        }

        // Listen to both signals
        timeoutController.signal.addEventListener('abort', abortHandler)
        userSignal.addEventListener('abort', abortHandler)

        combinedSignal = combinedController.signal
    }

    try {
        const response = await fetch(url, {
            ...options,
            signal: combinedSignal,
        })
        clearTimeout(timeoutId)
        return response
    } catch (error) {
        clearTimeout(timeoutId)
        throw error
    }
}

/**
 * Main fetch function
 */
async function fetchRequest<T>(
    url: string,
    options: FetchOptions = {}
): Promise<FetchResponse<T>> {
    const {
        params,
        withCredentials = true,
        timeout,
        paramsSerializer,
        signal: userSignal,
        responseType = 'json',
        headers: customHeaders = {},
        ...fetchOptions
    } = options

    // Build URL with query parameters
    let finalUrl = url
    if (params && Object.keys(params).length > 0) {
        const queryString = buildQueryString(params, paramsSerializer)
        if (queryString) {
            finalUrl += (url.includes('?') ? '&' : '?') + queryString
        }
    }

    // Set up headers
    const headers: Record<string, string> = {}

    // Copy custom headers
    if (customHeaders) {
        if (customHeaders instanceof Headers) {
            customHeaders.forEach((value, key) => {
                headers[key] = value
            })
        } else if (Array.isArray(customHeaders)) {
            customHeaders.forEach(([key, value]) => {
                headers[key] = value
            })
        } else {
            Object.assign(headers, customHeaders)
        }
    }

    // Only set Content-Type to application/json if body is not FormData
    if (!fetchOptions.body || !(fetchOptions.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json'
    }

    // Set up fetch options
    const requestOptions: RequestInit = {
        ...fetchOptions,
        headers,
        credentials: withCredentials ? 'include' : 'same-origin',
    }

    try {
        const response = await fetchWithTimeout(
            finalUrl,
            requestOptions,
            timeout,
            userSignal
        )

        // Handle non-2xx responses
        if (!response.ok) {
            const errorMessage = `HTTP ${response.status}: ${response.statusText}`
            let responseData = undefined
            try {
                responseData = await response.clone().json()
            } catch (error) {
                try {
                    responseData = await response.clone().text()
                } catch (textError) {
                    // If both fail, just use undefined
                    responseData = undefined
                }
            }
            throw new FetchError(
                errorMessage,
                response.status,
                response.statusText,
                response,
                responseData
            )
        }

        // Parse response based on responseType
        let data: T
        const text = await response.clone().text()

        // Handle 204 No Content responses
        if (response.status === 204 || !text || text.trim() === '') {
            data = null as unknown as T
        } else {
            switch (responseType) {
                case 'json':
                    data = await response.json()
                    break
                case 'text':
                    data = (await response.text()) as unknown as T
                    break
                case 'blob':
                    data = (await response.blob()) as unknown as T
                    break
                case 'arraybuffer':
                    data = (await response.arrayBuffer()) as unknown as T
                    break
                case 'formdata':
                    data = (await response.formData()) as unknown as T
                    break
                default:
                    // Fallback to auto-detection for backward compatibility
                    const contentType = response.headers.get('content-type')
                    if (
                        contentType &&
                        contentType.includes('application/json')
                    ) {
                        data = await response.json()
                    } else {
                        data = (await response.text()) as unknown as T
                    }
                    break
            }
        }

        return {
            data,
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
        }
    } catch (error) {
        if (error instanceof FetchError) {
            throw error
        }

        // Handle network errors, timeouts, etc.
        throw new FetchError(
            error instanceof Error ? error.message : 'Network error',
            0,
            'Network Error'
        )
    }
}

/**
 * HTTP method helpers
 */
export const httpClient = {
    get: <TResponse, TData>(
        url: string,
        options: FetchOptions = {},
        data?: TData
    ): Promise<FetchResponse<TResponse>> => {
        const requestOptions = { ...options, method: 'GET' as const }
        // Don't add body to GET requests - use params instead
        if (data && !options.params) {
            requestOptions.params = data
        }
        return fetchRequest<TResponse>(url, requestOptions)
    },

    post: <TResponse, TData>(
        url: string,
        data?: TData,
        options: FetchOptions = {}
    ): Promise<FetchResponse<TResponse>> =>
        fetchRequest<TResponse>(url, {
            ...options,
            method: 'POST',
            body:
                data instanceof FormData
                    ? data
                    : data
                      ? JSON.stringify(data)
                      : undefined,
        }),

    put: <TResponse, TData>(
        url: string,
        data?: TData,
        options: FetchOptions = {}
    ): Promise<FetchResponse<TResponse>> =>
        fetchRequest<TResponse>(url, {
            ...options,
            method: 'PUT',
            body:
                data instanceof FormData
                    ? data
                    : data
                      ? JSON.stringify(data)
                      : undefined,
        }),

    patch: <TResponse, TData>(
        url: string,
        data?: TData,
        options: FetchOptions = {}
    ): Promise<FetchResponse<TResponse>> =>
        fetchRequest<TResponse>(url, {
            ...options,
            method: 'PATCH',
            body:
                data instanceof FormData
                    ? data
                    : data
                      ? JSON.stringify(data)
                      : undefined,
        }),

    delete: <TResponse, TData>(
        url: string,
        options: FetchOptions = {},
        data?: TData
    ): Promise<FetchResponse<TResponse>> => {
        const requestOptions = { ...options, method: 'DELETE' as const }
        if (data) {
            requestOptions.body = JSON.stringify(data)
        }
        return fetchRequest<TResponse>(url, requestOptions)
    },
}

/**
 * Create an AbortController for simple cancellation
 */
export function createAbortController(): AbortController {
    return new AbortController()
}

export default httpClient
