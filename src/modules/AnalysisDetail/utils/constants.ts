import { ChefHat, ListChecks, ShieldAlert, Sparkles } from 'lucide-react'

import type { AnalysisSectionType } from '@/types/Media/AnalysisSectionType.type'

export const SECTION_META: Record<
    AnalysisSectionType,
    { label: string; icon: React.ElementType }
> = {
    TECHNIQUE: { label: 'Technique', icon: ChefHat },
    SAFETY: { label: 'Safety', icon: ShieldAlert },
    QUALITY: { label: 'Quality', icon: Sparkles },
    NEXT_STEPS: { label: 'Next Steps', icon: ListChecks },
}
