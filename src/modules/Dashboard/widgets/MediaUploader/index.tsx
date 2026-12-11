'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { Upload, X, Loader2, ArrowRight } from 'lucide-react'
import Dropzone from 'react-dropzone'

import { cn } from '@/lib/utils'
import FetchError from '@/lib/httpClient/classes/FetchError'
import { useUploadMedia } from '@/hooks/queriesMutations/media/use-media-mutations'
import { Button } from '@/widgets/Button'
import { Card } from '@/widgets/Card'
import {
    ACCEPTED_TYPES,
    DROPZONE_ACCEPT,
    FILE_LABELS,
    MAX_SIZE_MB,
} from '../../utils/constants'

interface MediaUploaderProps {
    onUploadSuccess?: () => void
}

function formatFileSize(bytes: number): string {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const GENERIC_UPLOAD_ERROR = 'Upload failed. Please try again.'

// 400 and 413 carry a user-safe message from the backend (e.g. unsupported type, too large).
function getUploadErrorMessage(error: unknown): string {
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

function formatFileType(mimeType: string): string {
    const subtype = mimeType.split('/')[1]
    if (!subtype) return mimeType
    return subtype.toUpperCase()
}

export function MediaUploader({ onUploadSuccess }: MediaUploaderProps) {
    const [preview, setPreview] = useState<string | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [dragOver, setDragOver] = useState<boolean>(false)

    const uploadMutation = useUploadMedia()

    const handleFileSelect = useCallback((file: File) => {
        if (!ACCEPTED_TYPES.includes(file.type)) {
            alert(`Please select a valid image file ${FILE_LABELS.join(',')}.`)
            return
        }
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
            alert(`File size must be under ${MAX_SIZE_MB}MB.`)
            return
        }

        setSelectedFile(file)
        const reader = new FileReader()
        reader.onload = (e) => setPreview(e.target?.result as string)
        reader.readAsDataURL(file)
    }, [])

    const handleDrop = useCallback(
        (acceptedFiles: File[]) => {
            const file = acceptedFiles[0]
            if (file) handleFileSelect(file)
        },
        [handleFileSelect]
    )

    const clearSelection = () => {
        setSelectedFile(null)
        setPreview(null)
    }

    const handleUpload = () => {
        if (!selectedFile) return

        uploadMutation.mutate(selectedFile, {
            onSuccess: () => {
                clearSelection()
                onUploadSuccess?.()
            },
        })
    }

    return (
        <div className="flex min-h-0 flex-col space-y-5">
            {!preview ? (
                <Dropzone
                    accept={DROPZONE_ACCEPT}
                    onDragOver={() => setDragOver(true)}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    multiple={false}
                >
                    {({ getRootProps, getInputProps, open }) => (
                        <section
                            {...getRootProps({
                                className: cn(
                                    'bg-uploader border-border flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-10 py-16 text-center transition-colors duration-200',
                                    dragOver
                                        ? 'border-primary bg-primary/10'
                                        : 'hover:border-primary hover:bg-primary/10'
                                ),
                            })}
                        >
                            <div>
                                <input {...getInputProps()} />
                                <div className="bg-background mx-auto flex h-16 w-16 items-center justify-center rounded-full">
                                    <Upload
                                        className={cn(
                                            'text-foreground h-7 w-7 transition-transform',
                                            dragOver && 'scale-110'
                                        )}
                                    />
                                </div>
                                <p className="font-display mt-5 text-xl">
                                    Drop your dish here
                                </p>
                                <p className="text-muted-foreground mt-2 text-sm">
                                    A photo of what you&rsquo;re making.
                                    We&rsquo;ll take it from there.
                                </p>
                                <Button
                                    variant="default"
                                    size="sm"
                                    className="mt-5 rounded-full px-6"
                                    type="button"
                                    onClick={(e) => {
                                        // open() directly; stop the root's click handler from opening the dialog a second time
                                        e.stopPropagation()
                                        open()
                                    }}
                                >
                                    Browse files
                                </Button>
                                <p className="text-muted-foreground mt-3 text-xs">
                                    {FILE_LABELS.join(', ')} up to {MAX_SIZE_MB}
                                    MB
                                </p>
                            </div>
                        </section>
                    )}
                </Dropzone>
            ) : (
                <Card className="gap-4 p-4">
                    <div className="flex items-start gap-4">
                        <div className="bg-uploader size-32 shrink-0 overflow-hidden rounded-lg">
                            <Image
                                width={128}
                                height={128}
                                src={preview}
                                alt="Preview"
                                className="size-full object-contain"
                            />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                                {selectedFile?.name}
                            </p>
                            {selectedFile && (
                                <p className="text-muted-foreground mt-1 text-sm">
                                    {formatFileType(selectedFile.type)} ·{' '}
                                    {formatFileSize(selectedFile.size)}
                                </p>
                            )}
                        </div>
                        <Button
                            onClick={clearSelection}
                            variant="ghost"
                            size="icon"
                            aria-label="Remove selected image"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                    <Button
                        onClick={handleUpload}
                        disabled={uploadMutation.isPending}
                        className="w-full"
                    >
                        {uploadMutation.isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading & Analyzing...
                            </>
                        ) : (
                            <>
                                Review my cooking
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                        )}
                    </Button>
                    {uploadMutation.isError && (
                        <p
                            className="text-destructive text-center text-sm"
                            data-testid="upload-error"
                        >
                            {getUploadErrorMessage(uploadMutation.error)}
                        </p>
                    )}
                </Card>
            )}
        </div>
    )
}
