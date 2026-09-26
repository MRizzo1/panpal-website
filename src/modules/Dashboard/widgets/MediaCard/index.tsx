'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Loader2, RefreshCw, Trash2, AlertTriangle } from 'lucide-react'

import {
    useReanalyzeMedia,
    useDeleteMedia,
} from '@/hooks/queriesMutations/media/use-media-mutations'
import { Button } from '@/widgets/Button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import { ConfirmationModal } from '@/widgets/ConfirmationModal'
import { ScoreDisplay } from '@/widgets/ScoreDisplay'
import { StatusBadge } from '@/widgets/StatusBadge'

import type MediaResponse from '@/types/Media/MediaResponse.type'

interface MediaCardProps {
    media: MediaResponse
    onDeleteSuccess?: (id: string) => void
}

export function MediaCard({ media, onDeleteSuccess }: MediaCardProps) {
    const router = useRouter()
    const reanalyzeMutation = useReanalyzeMedia()
    const deleteMutation = useDeleteMedia()
    const [confirmAction, setConfirmAction] = useState<
        'delete' | 'reanalyze' | null
    >(null)

    const isLoading = reanalyzeMutation.isPending || deleteMutation.isPending
    const confirmCopy =
        confirmAction === 'delete'
            ? {
                  title: 'Delete this dish?',
                  description: 'This cannot be undone.',
                  confirmLabel: 'Delete',
                  confirmVariant: 'destructive' as const,
              }
            : {
                  title: 'Re-analyze this dish?',
                  description: 'The current analysis will be replaced.',
                  confirmLabel: 'Re-analyze',
                  confirmVariant: 'default' as const,
              }

    return (
        <>
            <Card
                className="cursor-pointer overflow-hidden p-0 pb-6 hover:shadow-md"
                onClick={() => router.push(`/analysis/${media.id}`)}
            >
                <div className="relative">
                    <Image
                        width={800}
                        height={600}
                        src={media.fileUrl}
                        alt={media.title ?? 'Uploaded dish'}
                        className="h-48 w-full object-cover"
                    />
                    {media.isDangerous && (
                        <div className="bg-destructive text-destructive-foreground absolute top-2 left-2 flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium">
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
                            onClick={(event) => {
                                event.stopPropagation()
                                setConfirmAction('reanalyze')
                            }}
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
                            onClick={(event) => {
                                event.stopPropagation()
                                setConfirmAction('delete')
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
            <ConfirmationModal
                open={confirmAction !== null}
                onOpenChange={(open) => {
                    if (!open) setConfirmAction(null)
                }}
                title={confirmCopy.title}
                description={confirmCopy.description}
                confirmLabel={confirmCopy.confirmLabel}
                confirmVariant={confirmCopy.confirmVariant}
                isConfirming={
                    confirmAction === 'delete'
                        ? deleteMutation.isPending
                        : reanalyzeMutation.isPending
                }
                onConfirm={() => {
                    if (confirmAction === 'delete') {
                        deleteMutation.mutate(media.id, {
                            onSuccess: () => {
                                onDeleteSuccess?.(media.id)
                                setConfirmAction(null)
                            },
                        })
                    } else if (confirmAction === 'reanalyze') {
                        reanalyzeMutation.mutate(media.id, {
                            onSuccess: () => setConfirmAction(null),
                        })
                    }
                }}
            />
        </>
    )
}
