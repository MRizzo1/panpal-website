import FetchError from '@/lib/httpClient/classes/FetchError'

export const stable = <T>(v: T) => JSON.parse(JSON.stringify(v ?? {}))

export const retryFun = (count: number, error: unknown) => {
    const isFetchError = (error: unknown): error is FetchError<unknown> => {
        return !!error && typeof error === 'object' && 'response' in error
    }

    if (!isFetchError(error)) {
        return count < 3
    }

    const status = error.response?.status || error?.status
    if (status >= 400 && status < 500) {
        return false
    }
    if (status === 503) {
        return false
    }
    return count < 3
}
