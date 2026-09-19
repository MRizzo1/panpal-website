'use client'

import { useEffect } from 'react'
import { useUser } from '@auth0/nextjs-auth0/client'

export function useAuthGuard() {
    const { user, isLoading } = useUser()

    useEffect(() => {
        if (!isLoading && !user) {
            window.location.href = '/login'
        }
    }, [isLoading, user])

    return { user, isLoading, isAuthenticated: !!user }
}
