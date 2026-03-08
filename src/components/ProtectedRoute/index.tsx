import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/stores/useAuthStore'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuthStore()
    const router = useRouter()

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login')
        }
    }, [user, isLoading, router])

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (!user) {
        return null
    }

    return <>{children}</>
}
