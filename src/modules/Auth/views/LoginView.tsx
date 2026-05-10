import { LoginForm } from '../widgets/LoginForm'

export function LoginView() {
    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--brand-pink)_1px,transparent_0)] bg-[length:24px_24px] opacity-20"
            />
            <LoginForm />
        </div>
    )
}
