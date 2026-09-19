import { Star } from 'lucide-react'

interface ScoreDisplayProps {
    score: number
    size?: 'sm' | 'md'
}

export function ScoreDisplay({ score, size = 'sm' }: ScoreDisplayProps) {
    const sizeStyles = {
        sm: {
            container: 'gap-0.5',
            icon: 'h-4 w-4',
            label: 'ml-1 text-sm',
        },
        md: {
            container: 'gap-1',
            icon: 'h-6 w-6',
            label: 'ml-2 text-lg',
        },
    }

    const s = sizeStyles[size]
    const stars = Array.from({ length: 5 }, (_, i) => i < score)

    return (
        <div className={`flex items-center ${s.container}`}>
            {stars.map((filled, i) => (
                <Star
                    key={i}
                    className={`${s.icon} ${filled ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
                />
            ))}
            <span className={`${s.label} font-medium`}>{score}/5</span>
        </div>
    )
}
