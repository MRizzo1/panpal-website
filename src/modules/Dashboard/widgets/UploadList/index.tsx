'use client'

import { ChefHat, CookingPot, UtensilsCrossed } from 'lucide-react'
import { useListMedia } from '@/hooks/queriesMutations/media/use-media-queries'
import { MediaCard } from '../MediaCard'
import { useMemo } from 'react'

export function UploadList() {
    const { data, isLoading } = useListMedia()

    const uploads = useMemo(() => data?.medias ?? [], [data])

    return (
        <section>
            <h2 className="mb-4 text-xl font-extrabold tracking-tight">
                <span className="bg-secondary/60 relative inline-block px-1">
                    Your Dishes
                </span>
            </h2>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {[1, 2].map((i) => (
                        <div
                            key={i}
                            className="bg-muted border-foreground/20 h-64 animate-pulse rounded-2xl border-2"
                        />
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
                        <UtensilsCrossed className="text-secondary h-8 w-8 -rotate-12 opacity-60" />
                        <ChefHat className="text-foreground animate-bounce-soft h-14 w-14 opacity-80" />
                        <CookingPot className="text-primary h-8 w-8 rotate-12 opacity-60" />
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
