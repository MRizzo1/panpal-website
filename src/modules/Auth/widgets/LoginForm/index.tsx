'use client'

import { Button } from '@/widgets/Button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/widgets/Card'
import { useAuthStore } from '@/lib/stores/useAuthStore'

export function LoginForm() {
    const { login, isLoading } = useAuthStore()

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">
                    Welcome to PanPal
                </CardTitle>
                <CardDescription className="text-base">
                    Your AI cooking companion. Sign in to upload your cooking
                    photos and get instant feedback!
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button
                    className="w-full py-6 text-lg"
                    disabled={isLoading}
                    onClick={() => login('/dashboard')}
                >
                    {isLoading ? 'Redirecting...' : 'Sign In'}
                </Button>
                <div className="text-center">
                    <button
                        className="text-muted-foreground text-sm hover:underline"
                        onClick={() => {
                            window.location.href =
                                '/auth/login?screen_hint=signup'
                        }}
                    >
                        Don&apos;t have an account? Sign up
                    </button>
                </div>
            </CardContent>
        </Card>
    )
}
