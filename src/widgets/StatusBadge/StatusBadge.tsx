import { Clock, CheckCircle, XCircle } from 'lucide-react'

import type { ProcessingStatusType } from '@/types/Media/ProcessingStatus.type'

interface StatusBadgeProps {
    status: ProcessingStatusType
    size?: 'sm' | 'md'
}

const sizeStyles = {
    sm: {
        chip: 'px-2 py-1 text-xs',
        icon: 'h-3 w-3',
    },
    md: {
        chip: 'px-3 py-1.5 text-sm',
        icon: 'h-4 w-4',
    },
}

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
    const s = sizeStyles[size]
    const baseChip = `border-foreground inline-flex items-center gap-1 rounded-full border-2 font-semibold ${s.chip}`

    switch (status) {
        case 'PENDING':
            return (
                <span className={`${baseChip} bg-primary/20 text-foreground`}>
                    <Clock className={`${s.icon} animate-pulse`} />
                    Analyzing...
                </span>
            )
        case 'COMPLETED':
            return (
                <span
                    className={`${baseChip} animate-pop-in bg-green-100 text-green-800`}
                >
                    <CheckCircle className={s.icon} />
                    Complete
                </span>
            )
        case 'FAILED':
            return (
                <span
                    className={`${baseChip} bg-destructive/20 text-destructive`}
                >
                    <XCircle className={s.icon} />
                    Failed
                </span>
            )
    }
}
