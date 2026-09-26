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
    Calendar,
} from 'lucide-react'

import { useAuthGuard } from '@/hooks/use-auth-guard'
import { useGetMedia } from '@/hooks/queriesMutations/media/use-media-queries'
import {
    useReanalyzeMedia,
    useDeleteMedia,
} from '@/hooks/queriesMutations/media/use-media-mutations'
import { Button } from '@/widgets/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/widgets/Card'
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
        <div className="space-y-8">
            {/* Back + actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <Button variant="ghost" size="sm" onClick={() => router.back()}>
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back
                </Button>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        size="sm"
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
                        size="sm"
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

            {/* Section label + title */}
            <div>
                <p className="text-secondary text-xs font-semibold tracking-[0.15em] uppercase">
                    Analysis
                </p>
                <div className="mt-2 flex items-center gap-4">
                    <h1 className="font-display text-3xl tracking-tight lg:text-4xl">
                        {media.title ?? 'Analysis Details'}
                    </h1>
                    <StatusBadge status={media.status} size="md" />
                </div>
            </div>

            {/* Image + Score row */}
            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="overflow-hidden p-0 lg:col-span-2">
                    <div className="relative">
                        <Image
                            src={media.fileUrl}
                            alt={media.title ?? 'Uploaded dish'}
                            width={800}
                            height={600}
                            className="max-h-[400px] w-full object-cover"
                        />
                        {media.isDangerous && (
                            <div className="bg-destructive text-destructive-foreground absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium">
                                <AlertTriangle className="h-4 w-4" />
                                Safety Warning
                            </div>
                        )}
                    </div>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Score</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {media.status === 'COMPLETED' &&
                        media.score !== null ? (
                            <ScoreDisplay score={media.score} size="md" />
                        ) : (
                            <p className="text-muted-foreground text-sm">
                                {media.status === 'PENDING'
                                    ? 'Awaiting analysis...'
                                    : 'No score available'}
                            </p>
                        )}
                        <div className="text-muted-foreground flex items-center gap-1.5 text-sm">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(media.createdAt).toLocaleDateString(
                                undefined,
                                {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                }
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Status states */}
            {media.status === 'PENDING' && (
                <Card>
                    <CardContent className="flex items-center gap-2 pt-6">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        AI is analyzing your dish...
                    </CardContent>
                </Card>
            )}

            {media.status === 'FAILED' && (
                <Card>
                    <CardContent className="pt-6">
                        <p className="text-destructive">
                            Analysis failed. Try re-analyzing your dish.
                        </p>
                    </CardContent>
                </Card>
            )}

            {/* Safety warning */}
            {media.isDangerous && media.status === 'COMPLETED' && (
                <Card className="border-destructive/50 bg-destructive/5">
                    <CardContent className="flex items-center gap-3 pt-6">
                        <AlertTriangle className="text-destructive h-5 w-5 shrink-0" />
                        <p className="text-destructive text-sm font-medium">
                            This dish has been flagged with a safety concern.
                            Please review the safety section below.
                        </p>
                    </CardContent>
                </Card>
            )}

            {/* Overview */}
            {media.status === 'COMPLETED' && media.advice && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-1.5">
                            <Leaf className="text-secondary h-4 w-4" />
                            Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="leading-relaxed">{media.advice}</p>
                    </CardContent>
                </Card>
            )}

            {/* Section cards */}
            {media.status === 'COMPLETED' && media.sections.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                    {media.sections.map((section) => {
                        const meta = SECTION_META[section.category]
                        return (
                            <Card key={section.category}>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-base">
                                        <span className="text-secondary font-display text-lg font-semibold">
                                            {meta.number}
                                        </span>
                                        {meta.label}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {section.text}
                                    </p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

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
