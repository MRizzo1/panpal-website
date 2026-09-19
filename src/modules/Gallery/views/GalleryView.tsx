'use client'

import { ChefHat, CookingPot, UtensilsCrossed } from 'lucide-react'

import { useAuthGuard } from '@/hooks/use-auth-guard'
import { useListMedia } from '@/hooks/queriesMutations/media/use-media-queries'

import { GalleryCard } from '../widgets/GalleryCard'

export function GalleryView() {
    const { user, isLoading: authLoading } = useAuthGuard()
    const { data, isLoading: mediaLoading } = useListMedia()

    if (authLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="animate-pulse text-lg">Loading...</div>
            </div>
        )
    }

    if (!user) return null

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
