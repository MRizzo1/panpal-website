'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import {
    Loader2,
    RefreshCw,
    Trash2,
    AlertTriangle,
    ArrowLeft,
    Leaf,
} from 'lucide-react'

import { useAuthGuard } from '@/hooks/use-auth-guard'
import { useGetMedia } from '@/hooks/queriesMutations/media/use-media-queries'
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

import { SECTION_META } from '../utils/constants'

interface AnalysisDetailViewProps {
    id: string
}

export function AnalysisDetailView({ id }: AnalysisDetailViewProps) {
    const router = useRouter()
    const { user, isLoading: authLoading } = useAuthGuard()
    const { data: media, isLoading: mediaLoading } = useGetMedia({ id })
    const reanalyzeMutation = useReanalyzeMedia()
    const deleteMutation = useDeleteMedia()
    const [confirmAction, setConfirmAction] = useState<
        'delete' | 'reanalyze' | null
    >(null)

    if (authLoading || mediaLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="animate-pulse text-lg">Loading...</div>
            </div>
        )
    }

    if (!user) return null

    if (!media) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4">
                <p className="text-muted-foreground text-lg">
                    Analysis not found
                </p>
                <Button
                    variant="outline"
                    onClick={() => router.push('/gallery')}
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Gallery
                </Button>
            </div>
        )
    }

    const isLoading = reanalyzeMutation.isPending || deleteMutation.isPending
    const confirmCopy =
        confirmAction === 'delete'
            ? {
                  title: 'Delete this analysis?',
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
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push('/gallery')}
                >
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back
                </Button>
                <h1 className="text-2xl font-semibold tracking-tight">
                    {media.title ?? 'Analysis Details'}
                </h1>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="overflow-hidden p-0">
                    <div className="relative">
                        <Image
                            src={media.fileUrl}
                            alt={media.title ?? 'Uploaded dish'}
                            width={800}
                            height={600}
                            className="h-auto w-full object-cover"
                        />
                        {media.isDangerous && (
                            <div className="bg-destructive text-destructive-foreground absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium">
                                <AlertTriangle className="h-4 w-4" />
                                Safety Warning
                            </div>
                        )}
                    </div>
                </Card>

                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <CardTitle className="text-xl">
                                        {media.title ?? 'Processing...'}
                                    </CardTitle>
                                    <CardDescription>
                                        Uploaded on{' '}
                                        {new Date(
                                            media.createdAt
                                        ).toLocaleDateString(undefined, {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </CardDescription>
                                </div>
                                <StatusBadge status={media.status} size="md" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {media.status === 'COMPLETED' && (
                                <>
                                    {media.score !== null && (
                                        <div className="bg-primary/10 rounded-xl p-4">
                                            <h3 className="text-foreground mb-2 text-sm font-semibold">
                                                Score
                                            </h3>
                                            <ScoreDisplay
                                                score={media.score}
                                                size="md"
                                            />
                                        </div>
                                    )}
                                    {media.advice && (
                                        <div>
                                            <h3 className="text-foreground mb-2 flex items-center gap-1.5 text-sm font-semibold">
                                                <Leaf className="text-secondary h-4 w-4" />
                                                Overview
                                            </h3>
                                            <p className="leading-relaxed">
                                                {media.advice}
                                            </p>
                                        </div>
                                    )}
                                    {media.sections.length > 0 && (
                                        <div className="space-y-3 pt-2">
                                            {media.sections.map((section) => {
                                                const meta =
                                                    SECTION_META[
                                                        section.category
                                                    ]
                                                const Icon = meta.icon
                                                return (
                                                    <div
                                                        key={section.category}
                                                        className="bg-muted/50 rounded-xl p-4"
                                                    >
                                                        <h4 className="text-foreground mb-1.5 flex items-center gap-1.5 text-sm font-semibold">
                                                            <Icon className="text-secondary h-4 w-4" />
                                                            {meta.label}
                                                        </h4>
                                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                                            {section.text}
                                                        </p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </>
                            )}

                            {media.status === 'PENDING' && (
                                <div className="text-muted-foreground flex items-center gap-2">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    AI is analyzing your dish...
                                </div>
                            )}

                            {media.status === 'FAILED' && (
                                <p className="text-destructive">
                                    Analysis failed. Try re-analyzing your dish.
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setConfirmAction('reanalyze')}
                            disabled={isLoading}
                        >
                            {reanalyzeMutation.isPending ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCw className="mr-2 h-4 w-4" />
                            )}
                            Re-analyze
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={() => setConfirmAction('delete')}
                            disabled={isLoading}
                        >
                            {deleteMutation.isPending ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Trash2 className="mr-2 h-4 w-4" />
                            )}
                            Delete
                        </Button>
                    </div>
                </div>
            </div>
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
                            onSuccess: () => router.push('/gallery'),
                        })
                    } else if (confirmAction === 'reanalyze') {
                        reanalyzeMutation.mutate(media.id, {
                            onSuccess: () => setConfirmAction(null),
                        })
                    }
                }}
            />
        </div>
    )
}
