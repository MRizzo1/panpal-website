import { useAuthStore } from '@/lib/stores/useAuthStore'
import { Button } from '@/widgets/Button'
import { Card, CardContent } from '@/widgets/Card'

export function MainLoginCard() {
    const { login, isLoading } = useAuthStore()

    return (
        <Card className="w-full max-w-md">
            <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center text-sm">
                    Snap a dish, get a friendly second opinion.
                </p>
                <Button
                    className="w-full py-6 text-lg"
                    disabled={isLoading}
                    onClick={() => login('/dashboard')}
                >
                    {isLoading ? 'Redirecting...' : 'Sign In to Cook'}
                </Button>
            </CardContent>
        </Card>
    )
}
