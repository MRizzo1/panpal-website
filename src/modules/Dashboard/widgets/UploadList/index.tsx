'use client'

import { useMemo } from 'react'
import { ChefHat, CookingPot, UtensilsCrossed } from 'lucide-react'

import { useListMedia } from '@/hooks/queriesMutations/media/use-media-queries'
import { Skeleton } from '@/widgets/Skeleton'

import { MediaCard } from '../MediaCard'

export function UploadList() {
    const { data, isLoading } = useListMedia()

    const uploads = useMemo(() => data?.medias ?? [], [data])

    return (
        <section>
            <h2 className="mb-4 text-xl font-semibold tracking-tight">
                Your Dishes
            </h2>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-64 rounded-xl" />
                    ))}
                </div>
            ) : uploads.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {uploads.map((media) => (
                        <MediaCard key={media.id} media={media} />
                    ))}
                </div>
            ) : (
                <div className="text-muted-foreground py-12 text-center">
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <UtensilsCrossed className="text-secondary h-8 w-8 opacity-60" />
                        <ChefHat className="text-foreground h-14 w-14 opacity-80" />
                        <CookingPot className="text-primary h-8 w-8 opacity-60" />
                    </div>
                    <p className="text-foreground text-lg font-semibold">
                        No dishes yet!
                    </p>
                    <p className="text-sm">
                        Upload a photo of your cooking to get started.
                    </p>
                </div>
            )}
        </section>
    )
}
