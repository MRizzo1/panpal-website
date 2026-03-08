'use client'

import { useCallback, useState } from 'react'
import { Upload, X, Loader2 } from 'lucide-react'
import { Button } from '@/widgets/Button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import { useUploadMedia } from '@/hooks/queriesMutations/media/useUploadMedia'
import MediaResponse from '@/types/Media/MediaResponse.type'
import Image from 'next/image'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE_MB = 10

interface MediaUploaderProps {
    onUploadSuccess?: (media: MediaResponse) => void
}

export function MediaUploader({ onUploadSuccess }: MediaUploaderProps) {
    const [preview, setPreview] = useState<string | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [dragOver, setDragOver] = useState(false)

    const uploadMutation = useUploadMedia()

    const handleFileSelect = useCallback((file: File) => {
        if (!ACCEPTED_TYPES.includes(file.type)) {
            alert('Please select a valid image file (JPEG, PNG, WebP, or GIF).')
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
        (e: React.DragEvent) => {
            e.preventDefault()
            setDragOver(false)
            const file = e.dataTransfer.files[0]
            if (file) handleFileSelect(file)
        },
        [handleFileSelect]
    )

    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0]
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
            onSuccess: (data) => {
                clearSelection()
                onUploadSuccess?.(data)
            },
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Upload Your Dish
                </CardTitle>
                <CardDescription>
                    Take a photo of your cooking and get instant AI feedback on
                    your technique!
                </CardDescription>
            </CardHeader>
            <CardContent>
                {!preview ? (
                    <div
                        className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                            dragOver
                                ? 'border-primary bg-primary/5'
                                : 'border-muted-foreground/30 hover:border-primary/50'
                        }`}
                        onDragOver={(e) => {
                            e.preventDefault()
                            setDragOver(true)
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() =>
                            document.getElementById('file-input')?.click()
                        }
                    >
                        <Upload className="text-muted-foreground mx-auto mb-3 h-10 w-10" />
                        <p className="text-sm font-medium">
                            Drag & drop your photo here, or click to browse
                        </p>
                        <p className="text-muted-foreground mt-1 text-xs">
                            JPEG, PNG, WebP, or GIF up to {MAX_SIZE_MB}MB
                        </p>
                        <input
                            id="file-input"
                            type="file"
                            accept={ACCEPTED_TYPES.join(',')}
                            className="hidden"
                            onChange={handleInputChange}
                        />
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="relative">
                            <Image
                                src={preview}
                                alt="Preview"
                                className="max-h-64 w-full rounded-lg border object-cover"
                            />
                            <button
                                onClick={clearSelection}
                                className="bg-background/80 hover:bg-background absolute top-2 right-2 rounded-full p-1"
                            >
                                <X className="h-4 w-4" />
                            </button>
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
            </CardContent>
        </Card>
    )
}
