'use client'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import { Button } from '@/widgets/Button'
import {
    Loader2,
    RefreshCw,
    Trash2,
    AlertTriangle,
    Star,
    Clock,
    CheckCircle,
    XCircle,
} from 'lucide-react'
import MediaResponse from '@/types/Media/MediaResponse.type'
import { useReanalyzeMedia } from '@/hooks/queriesMutations/media/useReanalyzeMedia'
import { useDeleteMedia } from '@/hooks/queriesMutations/media/useDeleteMedia'
import Image from 'next/image'

interface MediaCardProps {
    media: MediaResponse
    onDeleteSuccess?: (id: string) => void
}

function StatusBadge({ status }: { status: MediaResponse['status'] }) {
    const baseChip =
        'border-foreground inline-flex items-center gap-1 rounded-full border-2 px-2 py-1 text-xs font-semibold'
    switch (status) {
        case 'PENDING':
            return (
                <span className={`${baseChip} bg-primary/20 text-foreground`}>
                    <Clock className="h-3 w-3 animate-pulse" />
                    Analyzing...
                </span>
            )
        case 'COMPLETED':
            return (
                <span
                    className={`${baseChip} animate-pop-in bg-green-100 text-green-800`}
                >
                    <CheckCircle className="h-3 w-3" />
                    Complete
                </span>
            )
        case 'FAILED':
            return (
                <span
                    className={`${baseChip} bg-destructive/20 text-destructive`}
                >
                    <XCircle className="h-3 w-3" />
                    Failed
                </span>
            )
    }
}

function ScoreDisplay({ score }: { score: number }) {
    const stars = Array.from({ length: 5 }, (_, i) => i < score)
    return (
        <div className="flex items-center gap-0.5">
            {stars.map((filled, i) => (
                <Star
                    key={i}
                    className={`h-4 w-4 ${filled ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
                />
            ))}
            <span className="ml-1 text-sm font-medium">{score}/5</span>
        </div>
    )
}

export function MediaCard({ media, onDeleteSuccess }: MediaCardProps) {
    const reanalyzeMutation = useReanalyzeMedia()
    const deleteMutation = useDeleteMedia()

    const isLoading = reanalyzeMutation.isPending || deleteMutation.isPending

    return (
        <Card className="overflow-hidden">
            <div className="relative">
                <Image
                    width={800}
                    height={600}
                    src={media.fileUrl}
                    alt={media.title ?? 'Uploaded dish'}
                    className="h-48 w-full object-cover"
                />
                {media.isDangerous && (
                    <div className="bg-destructive text-destructive-foreground border-foreground animate-wiggle absolute top-2 left-2 flex items-center gap-1 rounded-full border-2 px-2 py-1 text-xs font-semibold">
                        <AlertTriangle className="h-3 w-3" />
                        Safety Warning
                    </div>
                )}
            </div>

            <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                        <CardTitle className="truncate text-lg">
                            {media.title ?? 'Processing...'}
                        </CardTitle>
                        <CardDescription className="text-xs">
                            {new Date(media.createdAt).toLocaleDateString(
                                undefined,
                                {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                }
                            )}
                        </CardDescription>
                    </div>
                    <StatusBadge status={media.status} />
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                {media.status === 'COMPLETED' && (
                    <>
                        {media.score !== null && (
                            <ScoreDisplay score={media.score} />
                        )}
                        {media.advice && (
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {media.advice}
                            </p>
                        )}
                    </>
                )}

                {media.status === 'PENDING' && (
                    <div className="text-muted-foreground flex items-center gap-2 text-sm">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        AI is analyzing your dish...
                    </div>
                )}

                {media.status === 'FAILED' && (
                    <p className="text-destructive text-sm">
                        Analysis failed. Try re-analyzing.
                    </p>
                )}

                <div className="flex gap-2 pt-1">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => reanalyzeMutation.mutate(media.id)}
                        disabled={isLoading}
                    >
                        {reanalyzeMutation.isPending ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                            <RefreshCw className="h-3 w-3" />
                        )}
                        <span className="ml-1">Re-analyze</span>
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            if (
                                confirm('Are you sure you want to delete this?')
                            ) {
                                deleteMutation.mutate(media.id, {
                                    onSuccess: () =>
                                        onDeleteSuccess?.(media.id),
                                })
                            }
                        }}
                        disabled={isLoading}
                        className="text-destructive hover:text-destructive"
                    >
                        {deleteMutation.isPending ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                            <Trash2 className="h-3 w-3" />
                        )}
                        <span className="ml-1">Delete</span>
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
