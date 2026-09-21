'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'
import Dropzone from 'react-dropzone'

import { cn } from '@/lib/utils'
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
        <div>
            {!preview ? (
                <Dropzone
                    accept={DROPZONE_ACCEPT}
                    onDragOver={() => setDragOver(true)}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    multiple={false}
                >
                    {({ getRootProps, getInputProps }) => (
                        <section
                            className={cn(
                                'bg-uploader border-border cursor-pointer rounded-xl border border-dashed p-10 text-center transition-colors duration-200',
                                dragOver
                                    ? 'border-primary bg-primary/10'
                                    : 'hover:border-primary hover:bg-primary/10'
                            )}
                        >
                            <div {...getRootProps()}>
                                <input {...getInputProps()} />
                                <Upload
                                    className={`text-foreground mx-auto h-10 w-10 transition-transform ${
                                        dragOver ? 'scale-110' : ''
                                    }`}
                                />
                                <p className="mt-3 text-sm font-semibold">
                                    Drag & drop your photo here, or click to
                                    browse
                                </p>
                                <p className="text-muted-foreground mt-1 text-xs">
                                    JPEG, PNG, WebP, or GIF up to {MAX_SIZE_MB}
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
                                <Upload className="mr-2 h-4 w-4" />
                                Upload & Get Feedback
                            </>
                        )}
                    </Button>
                    {uploadMutation.isError && (
                        <p className="text-destructive text-center text-sm">
                            Upload failed. Please try again.
                        </p>
                    )}
                </Card>
            )}
        </div>
    )
}
