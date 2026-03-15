import { AnalysisDetailView } from '@/modules/AnalysisDetail'
import { AppLayout } from '@/modules/Layout'

interface AnalysisDetailPageProps {
    params: Promise<{ id: string }>
}

export default async function AnalysisDetailPage({
    params,
}: AnalysisDetailPageProps) {
    const { id } = await params

    return (
        <AppLayout>
            <AnalysisDetailView id={id} />
        </AppLayout>
    )
}
