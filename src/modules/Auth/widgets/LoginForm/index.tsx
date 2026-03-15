'use client'

import { MainLoginCard } from '../MainLoginCard'
import { LoginHeader } from '../LoginHeader'

export function LoginForm() {
    return (
        <div className="h-full w-full max-w-md">
            <LoginHeader />
            <MainLoginCard />
        </div>
    )
}
