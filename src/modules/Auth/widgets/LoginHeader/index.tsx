import { ChefHatIcon } from 'lucide-react'

export function LoginHeader() {
    return (
        <div className="absolute top-1/6 right-0 left-0 flex -translate-y-1/6 flex-col items-center text-center">
            <ChefHatIcon className="text-secondary mx-auto h-16 w-16" />
            <h1 className="text-3xl font-bold">PanPal</h1>
            <p>Artisanal Intelligence for the modern chef</p>
        </div>
    )
}
