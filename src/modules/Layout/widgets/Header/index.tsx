'use client'

import { useUser } from '@auth0/nextjs-auth0/client'
import { useQuery } from '@tanstack/react-query'
import { ChefHat, LogOut } from 'lucide-react'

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
        <header className="bg-card border-border border-b-2">
            <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                    <div className="bg-secondary border-foreground shadow-stamp-sm animate-pop-in flex h-9 w-9 items-center justify-center rounded-full border-2">
                        <ChefHat className="text-foreground h-5 w-5" />
                    </div>
                    <h1 className="text-xl font-extrabold tracking-tight">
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
