import { Accept } from 'react-dropzone'

export const FILE_CONFIG = {
    JPEG: { mime: 'image/jpeg', ext: ['.jpeg', '.jpg'], label: 'JPEG' },
    PNG: { mime: 'image/png', ext: ['.png'], label: 'PNG' },
    WEBP: { mime: 'image/webp', ext: ['.webp'], label: 'WEBP' },
} as const
// Allowed types and MAX_SIZE_MB must match panpal-service
// (MediaUploadValidator and spring.servlet.multipart.max-file-size).
export const ACCEPTED_TYPES: string[] = Object.values(FILE_CONFIG).map(
    (f) => f.mime
)
export const FILE_LABELS: string[] = Object.values(FILE_CONFIG).map(
    (f) => f.label
)
export const DROPZONE_ACCEPT: Accept = Object.values(FILE_CONFIG).reduce(
    (acc, curr) => {
        acc[curr.mime] = curr.ext
        return acc
    },
    {} as Accept
)
export const MAX_SIZE_MB = 10
