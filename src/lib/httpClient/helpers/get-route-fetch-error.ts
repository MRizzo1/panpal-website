import FetchError from '../classes/FetchError'

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null
}

function getStringField(
    value: Record<string, unknown>,
    key: string
): string | undefined {
    const field = value[key]
    return typeof field === 'string' ? field : undefined
}

export function getRouteFetchError(
    error: unknown
): { status: number; message: string } | null {
    if (!(error instanceof FetchError) || error.status <= 0) {
        return null
    }

    const { data, status, statusText } = error
    let message = 'Request failed'

    if (typeof data === 'string') {
        message = data
    } else if (isRecord(data)) {
        message =
            getStringField(data, 'error') ??
            getStringField(data, 'message') ??
            statusText ??
            'Request failed'
    } else if (statusText) {
        message = statusText
    }

    return { status, message }
}
