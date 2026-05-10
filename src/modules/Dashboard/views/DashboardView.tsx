'use client'

import { useEffect } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { useQueryClient } from '@tanstack/react-query'
import { MediaUploader, UploadList } from '../widgets'
import { MEDIA_LIST_QUERY_KEY } from '@/hooks/queriesMutations/media/useListMedia'

export function DashboardView() {
    const { user: auth0User, isLoading: auth0Loading } = useUser()
    const queryClient = useQueryClient()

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

    const handleUploadSuccess = () => {
        queryClient.invalidateQueries({ queryKey: MEDIA_LIST_QUERY_KEY })
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                    <span className="bg-secondary/60 relative inline-block px-1">
                        Upload
                    </span>
                </h1>
                <p className="text-muted-foreground mt-2 text-sm">
                    Snap a photo of your dish for a friendly AI taste-test.
                </p>
            </div>
            <MediaUploader onUploadSuccess={handleUploadSuccess} />
            <UploadList />
        </div>
    )
}
