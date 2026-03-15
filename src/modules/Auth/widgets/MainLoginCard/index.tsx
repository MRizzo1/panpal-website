import { Button } from '@/widgets/Button'
import { Card, CardContent } from '@/widgets/Card'
import { useAuthStore } from '@/lib/stores/useAuthStore'

export function MainLoginCard() {
    const { login, isLoading } = useAuthStore()

    return (
        <Card className="w-full max-w-md">
            <CardContent className="space-y-4">
                <Button
                    className="w-full py-6 text-lg"
                    disabled={isLoading}
                    onClick={() => login('/dashboard')}
                >
                    {isLoading ? 'Redirecting...' : 'Sign In'}
                </Button>
            </CardContent>
        </Card>
    )
}
