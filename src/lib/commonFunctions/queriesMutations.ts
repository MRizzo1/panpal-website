import FetchError from '../httpClient/classes/FetchError'

export const retryFun = (count: number, error: unknown) => {
    const isFetchError = (error: unknown): error is FetchError<unknown> => {
        return !!error && typeof error === 'object' && 'response' in error
    }

    if (!isFetchError(error)) {
        return count < 3
    }

    const status = error.response?.status || error?.status
    if (status >= 400 && status < 500) {
        return false // Don't retry 4xx errors
    }
    if (status === 503) {
        return false // Don't retry service unavailable
    }
    return count < 3 // Retry other errors up to 3 times
}
