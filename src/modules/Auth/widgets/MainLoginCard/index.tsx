import { EggIcon, LeafIcon } from 'lucide-react'
import { Button } from '@/widgets/Button'
import { Card, CardContent } from '@/widgets/Card'
import { useAuthStore } from '@/lib/stores/useAuthStore'

export function MainLoginCard() {
    const { login, isLoading } = useAuthStore()

    return (
        <Card className="relative w-full max-w-md overflow-hidden">
            <LeafIcon
                aria-hidden
                className="text-secondary pointer-events-none absolute -top-3 -left-3 h-16 w-16 -rotate-12 opacity-30"
            />
            <EggIcon
                aria-hidden
                className="text-primary pointer-events-none absolute -right-3 -bottom-3 h-14 w-14 rotate-12 opacity-30"
            />
            <CardContent className="relative space-y-4">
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
