'use client'

import { useEffect } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { useRouter } from 'next/navigation'
import { useGetMedia } from '@/hooks/queriesMutations/media/useGetMedia'
import { useReanalyzeMedia } from '@/hooks/queriesMutations/media/useReanalyzeMedia'
import { useDeleteMedia } from '@/hooks/queriesMutations/media/useDeleteMedia'
import { Button } from '@/widgets/Button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import {
    Loader2,
    RefreshCw,
    Trash2,
    AlertTriangle,
    Star,
    Clock,
    CheckCircle,
    XCircle,
    ArrowLeft,
    Leaf,
} from 'lucide-react'
import Image from 'next/image'

interface AnalysisDetailViewProps {
    id: string
}

export function AnalysisDetailView({ id }: AnalysisDetailViewProps) {
    const router = useRouter()
    const { user: auth0User, isLoading: auth0Loading } = useUser()
    const { data: media, isLoading: mediaLoading } = useGetMedia({ id })
    const reanalyzeMutation = useReanalyzeMedia()
    const deleteMutation = useDeleteMedia()

    useEffect(() => {
        if (!auth0Loading && !auth0User) {
            window.location.href = '/login'
        }
    }, [auth0Loading, auth0User])

    if (auth0Loading || mediaLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="animate-pulse text-lg">Loading...</div>
            </div>
        )
    }

    if (!auth0User) return null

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

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this analysis?')) {
            deleteMutation.mutate(media.id, {
                onSuccess: () => router.push('/gallery'),
            })
        }
    }

    const renderStatusBadge = () => {
        const baseChip =
            'border-foreground inline-flex items-center gap-1 rounded-full border-2 px-3 py-1.5 text-sm font-semibold'
        switch (media.status) {
            case 'PENDING':
                return (
                    <span
                        className={`${baseChip} bg-primary/20 text-foreground`}
                    >
                        <Clock className="h-4 w-4 animate-pulse" />
                        Analyzing...
                    </span>
                )
            case 'COMPLETED':
                return (
                    <span
                        className={`${baseChip} animate-pop-in bg-green-100 text-green-800`}
                    >
                        <CheckCircle className="h-4 w-4" />
                        Complete
                    </span>
                )
            case 'FAILED':
                return (
                    <span
                        className={`${baseChip} bg-destructive/20 text-destructive`}
                    >
                        <XCircle className="h-4 w-4" />
                        Failed
                    </span>
                )
        }
    }

    const renderStars = (score: number) => {
        const stars = Array.from({ length: 5 }, (_, i) => i < score)
        return (
            <div className="flex items-center gap-1">
                {stars.map((filled, i) => (
                    <Star
                        key={i}
                        className={`h-6 w-6 ${filled ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
                    />
                ))}
                <span className="ml-2 text-lg font-semibold">{score}/5</span>
            </div>
        )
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
                <h1 className="text-2xl font-extrabold tracking-tight">
                    <span className="bg-secondary/60 relative inline-block px-1">
                        {media.title ?? 'Analysis Details'}
                    </span>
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
                            <div className="bg-destructive text-destructive-foreground border-foreground animate-wiggle absolute top-4 left-4 flex items-center gap-2 rounded-full border-2 px-3 py-2 text-sm font-semibold">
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
                                {renderStatusBadge()}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {media.status === 'COMPLETED' && (
                                <>
                                    {media.score !== null && (
                                        <div className="bg-primary/10 border-foreground shadow-stamp-sm animate-pop-in rounded-xl border-2 p-4">
                                            <h3 className="text-foreground mb-2 text-sm font-semibold">
                                                Score
                                            </h3>
                                            {renderStars(media.score)}
                                        </div>
                                    )}
                                    {media.advice && (
                                        <div>
                                            <h3 className="text-foreground mb-2 flex items-center gap-1.5 text-sm font-semibold">
                                                <Leaf className="text-secondary h-4 w-4" />
                                                AI Feedback
                                            </h3>
                                            <p className="leading-relaxed">
                                                {media.advice}
                                            </p>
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
                            onClick={() => reanalyzeMutation.mutate(media.id)}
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
                            onClick={handleDelete}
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
        </div>
    )
}
