import FetchError from '@/lib/httpClient/classes/FetchError'

const GENERIC_UPLOAD_ERROR = 'Upload failed. Please try again.'

export function formatFileSize(bytes: number): string {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatFileType(mimeType: string): string {
    const subtype = mimeType.split('/')[1]
    if (!subtype) return mimeType
    return subtype.toUpperCase()
}

// 400 and 413 carry a user-safe message from the backend (e.g. unsupported type, too large).
export function getUploadErrorMessage(error: unknown): string {
    if (
        error instanceof FetchError &&
        (error.status === 400 || error.status === 413)
    ) {
        const data: unknown = error.data
        if (
            typeof data === 'object' &&
            data !== null &&
            'error' in data &&
            typeof data.error === 'string'
        ) {
            return data.error
        }
    }
    return GENERIC_UPLOAD_ERROR
}
