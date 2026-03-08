'use client'

import { useEffect, useCallback, useState } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { LogOut, ChefHat } from 'lucide-react'
import { Button } from '@/widgets/Button'
import { useAuthStore } from '@/lib/stores/useAuthStore'
import { MediaUploader } from '../widgets'
import { MediaCard } from '../widgets'
import { useQueries, useQuery } from '@tanstack/react-query'
import { authService } from '@/services/AuthService'
import { mediaService } from '@/services/MediaService'
import MediaResponse from '@/types/Media/MediaResponse.type'

const STORAGE_KEY = 'panpal_upload_ids'

function getStoredIds(): string[] {
    if (typeof window === 'undefined') return []
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : []
    } catch {
        return []
    }
}

function storeId(id: string) {
    const ids = getStoredIds()
    if (!ids.includes(id)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([id, ...ids]))
    }
}

function removeStoredId(id: string) {
    const ids = getStoredIds().filter((i) => i !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export function DashboardView() {
    const { user: auth0User, isLoading: auth0Loading } = useUser()
    const { logout } = useAuthStore()
    const [uploadIds, setUploadIds] = useState<string[]>(() => getStoredIds())

    // Callback for when a new upload completes
    const onUploadSuccess = useCallback((media: MediaResponse) => {
        storeId(media.id)
        setUploadIds(getStoredIds())
    }, [])

    // Callback for when a media is deleted
    const onDeleteSuccess = useCallback((id: string) => {
        removeStoredId(id)
        setUploadIds(getStoredIds())
    }, [])

    // Fetch the backend user profile
    const { data: backendUser } = useQuery({
        queryKey: ['auth', 'me'],
        queryFn: () => authService.getCurrentUser(),
        enabled: !!auth0User,
    })

    // Fetch each tracked upload individually
    const mediaQueries = useQueries({
        queries: uploadIds.map((id) => ({
            queryKey: ['media', id],
            queryFn: () => mediaService.getMedia(id),
            enabled: !!auth0User,
            refetchInterval: (query: { state: { data?: MediaResponse } }) => {
                const data = query.state.data
                if (data && data.status === 'PENDING') return 5000
                return false
            },
        })),
    })

    const uploads = mediaQueries
        .map((q) => q.data)
        .filter((d): d is MediaResponse => !!d)
    const uploadsLoading =
        uploadIds.length > 0 && mediaQueries.some((q) => q.isLoading)

    // Redirect to login if not authenticated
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

    const displayName =
        backendUser?.displayName ?? auth0User.name ?? auth0User.email ?? 'Chef'

    return (
        <div className="bg-background min-h-screen">
            {/* Header */}
            <header className="bg-card border-b">
                <div className="container mx-auto flex items-center justify-between px-4 py-4">
                    <div className="flex items-center gap-2">
                        <ChefHat className="text-primary h-7 w-7" />
                        <h1 className="text-xl font-bold">PanPal</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-muted-foreground text-sm">
                            Hey, <strong>{displayName}</strong>!
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => logout()}
                        >
                            <LogOut className="mr-1 h-4 w-4" />
                            Sign Out
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto max-w-4xl space-y-8 px-4 py-8">
                {/* Upload Section */}
                <MediaUploader onUploadSuccess={onUploadSuccess} />

                {/* Uploads List */}
                <section>
                    <h2 className="mb-4 text-xl font-bold">Your Dishes</h2>

                    {uploadsLoading ? (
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
                                <MediaCard
                                    key={media.id}
                                    media={media}
                                    onDeleteSuccess={onDeleteSuccess}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-muted-foreground py-12 text-center">
                            <ChefHat className="mx-auto mb-3 h-12 w-12 opacity-50" />
                            <p className="text-lg font-medium">
                                No dishes yet!
                            </p>
                            <p className="text-sm">
                                Upload a photo of your cooking to get started.
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}
