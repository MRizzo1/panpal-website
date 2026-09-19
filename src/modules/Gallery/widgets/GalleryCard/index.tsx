'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { AlertTriangle } from 'lucide-react'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import { ScoreDisplay } from '@/widgets/ScoreDisplay'
import { StatusBadge } from '@/widgets/StatusBadge'

import type MediaResponse from '@/types/Media/MediaResponse.type'

interface GalleryCardProps {
    media: MediaResponse
}

export function GalleryCard({ media }: GalleryCardProps) {
    const router = useRouter()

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
                    <StatusBadge status={media.status} />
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
                    <ScoreDisplay score={media.score} size="sm" />
                </CardContent>
            )}
        </Card>
    )
}
