'use client'

import { ChefHat } from 'lucide-react'
import { useListMedia } from '@/hooks/queriesMutations/media/useListMedia'
import { MediaCard } from '../MediaCard'
import { useMemo } from 'react'

export function UploadList() {
    const { data, isLoading } = useListMedia()

    const uploads = useMemo(() => data?.medias ?? [], [data])

    return (
        <section>
            <h2 className="mb-4 text-xl font-bold">Your Dishes</h2>

            {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {[1, 2].map((i) => (
                        <div
                            key={i}
                            className="bg-muted h-64 animate-pulse rounded-lg"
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
                    <ChefHat className="mx-auto mb-3 h-12 w-12 opacity-50" />
                    <p className="text-lg font-medium">No dishes yet!</p>
                    <p className="text-sm">
                        Upload a photo of your cooking to get started.
                    </p>
                </div>
            )}
        </section>
    )
}
