'use client'

import { useQueryClient } from '@tanstack/react-query'
import { ChefHat } from 'lucide-react'

import { useAuthGuard } from '@/hooks/use-auth-guard'
import { MEDIA_LIST_QUERY_KEY } from '@/hooks/queriesMutations/media/constants'
import { SECTION_META } from '@/modules/AnalysisDetail/utils/constants'

import { MediaUploader, UploadList } from '../widgets'

export function DashboardView() {
    const { user, isLoading } = useAuthGuard()
    const queryClient = useQueryClient()

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="animate-pulse text-lg">Loading...</div>
            </div>
        )
    }

    if (!user) return null

    const handleUploadSuccess = () => {
        queryClient.invalidateQueries({ queryKey: MEDIA_LIST_QUERY_KEY })
    }

    return (
        <div className="space-y-10">
            {/* Hero */}
            <div
                className="-mx-6 -mt-6 overflow-hidden bg-cover bg-left bg-no-repeat px-6 py-12 md:py-16 lg:-mx-10 lg:-mt-10 lg:px-10"
                style={{
                    backgroundImage: `linear-gradient(to right, transparent 30%, var(--background) 75%), url(/images/hero-pancakes.jpg)`,
                }}
            >
                <div className="relative ml-auto max-w-md md:max-w-lg">
                    <span className="text-secondary border-secondary/30 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.1em] uppercase">
                        <ChefHat className="h-3.5 w-3.5" />A second set of eyes
                        for your cooking
                    </span>
                    <h1 className="font-display mt-5 text-4xl tracking-tight lg:text-5xl">
                        Good food gets{' '}
                        <em className="text-secondary">even better.</em>
                    </h1>
                    <p className="text-muted-foreground mt-4 text-base leading-relaxed lg:text-lg">
                        Show us what you made. Get a thoughtful look at your
                        technique, food safety, and the little things that make
                        a dish shine.
                    </p>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <MediaUploader onUploadSuccess={handleUploadSuccess} />

                {/* What we look at */}
                <div className="border-secondary bg-card rounded-xl border-t-4 px-6 py-8 shadow-sm">
                    <div className="bg-secondary/20 mb-4 flex h-10 w-10 items-center justify-center rounded-full">
                        <ChefHat className="text-foreground h-5 w-5" />
                    </div>
                    <h2 className="font-display text-2xl tracking-tight">
                        A better cook, one dish at a time.
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        The best feedback is the kind you can use next time.
                        Here&rsquo;s what we&rsquo;ll look at:
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4">
                        {Object.values(SECTION_META).map((meta) => (
                            <div
                                key={meta.number}
                                className="flex items-start gap-3"
                            >
                                <span className="text-secondary font-display text-lg leading-none font-semibold">
                                    {meta.number}
                                </span>
                                <div>
                                    <p className="text-sm font-semibold">
                                        {meta.label}
                                    </p>
                                    <p className="text-muted-foreground text-sm">
                                        {meta.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <UploadList />
        </div>
    )
}
