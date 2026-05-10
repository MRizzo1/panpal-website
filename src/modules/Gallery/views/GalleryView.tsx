'use client'

import { useEffect } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { useRouter } from 'next/navigation'
import { useListMedia } from '@/hooks/queriesMutations/media/useListMedia'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import {
    ChefHat,
    Clock,
    CheckCircle,
    XCircle,
    AlertTriangle,
    Star,
    CookingPot,
    UtensilsCrossed,
} from 'lucide-react'
import Image from 'next/image'
import MediaResponse from '@/types/Media/MediaResponse.type'

function GalleryCard({ media }: { media: MediaResponse }) {
    const router = useRouter()

    const renderStatusBadge = () => {
        const baseChip =
            'border-foreground inline-flex items-center gap-1 rounded-full border-2 px-2 py-1 text-xs font-semibold'
        switch (media.status) {
            case 'PENDING':
                return (
                    <span
                        className={`${baseChip} bg-primary/20 text-foreground`}
                    >
                        <Clock className="h-3 w-3 animate-pulse" />
                        Analyzing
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

    const renderStars = (score: number) => {
        const stars = Array.from({ length: 5 }, (_, i) => i < score)
        return (
            <div className="flex items-center gap-0.5">
                {stars.map((filled, i) => (
                    <Star
                        key={i}
                        className={`h-3 w-3 ${filled ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
                    />
                ))}
            </div>
        )
    }

    return (
        <Card
            className="cursor-pointer overflow-hidden hover:-translate-y-1 hover:rotate-[-1deg]"
            onClick={() => router.push(`/analysis/${media.id}`)}
        >
            <div className="relative">
                <Image
                    src={media.fileUrl}
                    alt={media.title ?? 'Uploaded dish'}
                    width={400}
                    height={300}
                    className="h-40 w-full object-cover"
                />
                {media.status === 'PENDING' && (
                    <div
                        aria-hidden
                        className="animate-shimmer-soft pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,var(--brand-amber)/0.35_50%,transparent_70%)] bg-[length:200%_100%]"
                    />
                )}
                {media.isDangerous && (
                    <div className="bg-destructive text-destructive-foreground border-foreground animate-wiggle absolute top-2 left-2 flex items-center gap-1 rounded-full border-2 p-1.5 text-xs font-medium">
                        <AlertTriangle className="h-3 w-3" />
                    </div>
                )}
            </div>
            <CardHeader className="p-3 pb-2">
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="truncate text-sm">
                        {media.title ?? 'Processing...'}
                    </CardTitle>
                    {renderStatusBadge()}
                </div>
                <CardDescription className="text-xs">
                    {new Date(media.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                    })}
                </CardDescription>
            </CardHeader>
            {media.status === 'COMPLETED' && media.score !== null && (
                <CardContent className="px-3 pt-0 pb-3">
                    {renderStars(media.score)}
                </CardContent>
            )}
        </Card>
    )
}

export function GalleryView() {
    const { user: auth0User, isLoading: auth0Loading } = useUser()
    const { data, isLoading: mediaLoading } = useListMedia()

    useEffect(() => {
        if (!auth0Loading && !auth0User) {
            window.location.href = '/login'
        }
    }, [auth0Loading, auth0User])

    if (auth0Loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="animate-pulse text-lg">Loading...</div>
            </div>
        )
    }

    if (!auth0User) return null

    const uploads = data?.medias ?? []

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                    <span className="bg-secondary/60 relative inline-block px-1">
                        Gallery
                    </span>
                </h1>
                <p className="text-muted-foreground mt-2 text-sm">
                    All the dishes you have shared with PanPal.
                </p>
            </div>

            {mediaLoading ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="bg-muted border-foreground/20 h-52 animate-pulse rounded-2xl border-2"
                        />
                    ))}
                </div>
            ) : uploads.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {uploads.map((media) => (
                        <GalleryCard key={media.id} media={media} />
                    ))}
                </div>
            ) : (
                <div className="text-muted-foreground py-16 text-center">
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <UtensilsCrossed className="text-secondary h-10 w-10 -rotate-12 opacity-60" />
                        <ChefHat className="text-foreground animate-bounce-soft h-16 w-16 opacity-80" />
                        <CookingPot className="text-primary h-10 w-10 rotate-12 opacity-60" />
                    </div>
                    <p className="text-foreground text-lg font-semibold">
                        No dishes yet!
                    </p>
                    <p className="text-sm">
                        Upload your first plate to get started.
                    </p>
                </div>
            )}
        </div>
    )
}
