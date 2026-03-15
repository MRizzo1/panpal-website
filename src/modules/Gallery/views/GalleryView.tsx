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
} from 'lucide-react'
import Image from 'next/image'
import MediaResponse from '@/types/Media/MediaResponse.type'

function GalleryCard({ media }: { media: MediaResponse }) {
    const router = useRouter()

    const renderStatusBadge = () => {
        switch (media.status) {
            case 'PENDING':
                return (
                    <span className="bg-primary/20 text-primary-foreground inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium">
                        <Clock className="h-3 w-3 animate-pulse" />
                        Analyzing
                    </span>
                )
            case 'COMPLETED':
                return (
                    <span className="inline-flex items-center gap-1 rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                        <CheckCircle className="h-3 w-3" />
                        Complete
                    </span>
                )
            case 'FAILED':
                return (
                    <span className="bg-destructive/20 text-destructive inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium">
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
            className="hover:shadow-primary/10 cursor-pointer overflow-hidden transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-lg"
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
                {media.isDangerous && (
                    <div className="bg-destructive text-destructive-foreground absolute top-2 left-2 flex items-center gap-1 rounded px-2 py-1 text-xs font-medium">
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
                <h1 className="text-2xl font-bold">Gallery</h1>
                <p className="text-muted-foreground text-sm">
                    All your analyzed dishes
                </p>
            </div>

            {mediaLoading ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="bg-muted h-52 animate-pulse rounded-lg"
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
                    <ChefHat className="mx-auto mb-4 h-16 w-16 opacity-50" />
                    <p className="text-lg font-medium">No dishes yet!</p>
                    <p className="text-sm">
                        Upload a photo of your cooking to get started.
                    </p>
                </div>
            )}
        </div>
    )
}
