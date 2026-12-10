'use client'

import { MainLoginCard } from '../MainLoginCard'
import { LoginHeader } from '../LoginHeader'

export function LoginForm() {
    return (
        <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
            <LoginHeader />
            <MainLoginCard />
            <p className="text-muted-foreground text-sm">
                Artisanal Intelligence for the modern chef
            </p>
        </div>
    )
}
