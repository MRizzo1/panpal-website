'use client'

import { useUser } from '@auth0/nextjs-auth0/client'
import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'
import { LogOut } from 'lucide-react'

import { useAuthStore } from '@/lib/stores/useAuthStore'
import { authService } from '@/lib/services/AuthService'
import { Button } from '@/widgets/Button'

export function Header() {
    const { user: auth0User } = useUser()
    const { logout } = useAuthStore()

    const { data: backendUser } = useQuery({
        queryKey: ['auth', 'me'],
        queryFn: () => authService.getCurrentUser(),
        enabled: !!auth0User,
    })

    const displayName =
        backendUser?.displayName ??
        auth0User?.name ??
        auth0User?.email ??
        'Chef'

    return (
        <header className="bg-card border-border border-b">
            <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                    <Image
                        src="/images/logo.png"
                        alt="PanPal"
                        width={36}
                        height={36}
                    />
                    <h1 className="text-xl font-semibold tracking-tight">
                        PanPal
                    </h1>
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
    )
}
