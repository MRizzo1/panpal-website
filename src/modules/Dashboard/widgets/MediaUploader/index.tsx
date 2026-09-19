'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'
import Dropzone from 'react-dropzone'
import { Button } from '@/widgets/Button'
import { useUploadMedia } from '@/hooks/queriesMutations/media/use-media-mutations'
import {
    ACCEPTED_TYPES,
    DROPZONE_ACCEPT,
    FILE_LABELS,
    MAX_SIZE_MB,
} from '../../utils/constants'

interface MediaUploaderProps {
    onUploadSuccess?: () => void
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
                            className={`bg-uploader cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 ${
                                dragOver
                                    ? 'border-foreground bg-primary/20 animate-wiggle'
                                    : 'border-foreground/40 hover:border-foreground hover:bg-primary/10 hover:-translate-y-0.5'
                            }`}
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
                <div className="space-y-4">
                    <div className="border-foreground shadow-stamp relative overflow-hidden rounded-2xl border-2">
                        <Image
                            width={800}
                            height={600}
                            src={preview}
                            alt="Preview"
                            className="max-h-64 w-full object-cover"
                        />
                        <Button
                            onClick={clearSelection}
                            variant="ghost"
                            size="icon"
                            className="bg-background/90 hover:bg-background absolute top-2 right-2 rounded-full p-1"
                            aria-label="Remove selected image"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="text-muted-foreground truncate text-sm">
                        {selectedFile?.name}
                    </p>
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
                </div>
            )}
        </div>
    )
}
