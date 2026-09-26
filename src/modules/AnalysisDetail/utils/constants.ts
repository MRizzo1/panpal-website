import { ChefHat, ListChecks, ShieldAlert, Sparkles } from 'lucide-react'

import type { AnalysisSectionType } from '@/types/Media/AnalysisSectionType.type'

export const SECTION_META: Record<
    AnalysisSectionType,
    {
        label: string
        icon: React.ElementType
        number: string
        description: string
    }
> = {
    TECHNIQUE: {
        label: 'Technique',
        icon: ChefHat,
        number: '01',
        description: 'How the dish comes together.',
    },
    SAFETY: {
        label: 'Safety',
        icon: ShieldAlert,
        number: '02',
        description: 'What to double-check before serving.',
    },
    QUALITY: {
        label: 'Quality',
        icon: Sparkles,
        number: '03',
        description: 'The details that make it delicious.',
    },
    NEXT_STEPS: {
        label: 'Next Steps',
        icon: ListChecks,
        number: '04',
        description: 'Small changes with a big payoff.',
    },
}
