import { ChefHatIcon } from 'lucide-react'

export function LoginHeader() {
    return (
        <div className="flex flex-col items-center text-center">
            <div className="bg-secondary border-foreground shadow-stamp animate-bounce-soft mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2">
                <ChefHatIcon className="text-foreground h-10 w-10" />
            </div>
            <h1 className="text-foreground text-4xl font-extrabold tracking-tight">
                PanPal
            </h1>
            <p className="text-muted-foreground mt-1 text-sm">
                Artisanal Intelligence for the modern chef
            </p>
        </div>
    )
}
