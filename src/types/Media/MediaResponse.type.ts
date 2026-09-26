import type AnalysisSectionResponse from './AnalysisSectionResponse.type'
import { MediaType } from './MediaType.type'
import { ProcessingStatusType } from './ProcessingStatus.type'

export default interface MediaResponse {
    id: string
    fileUrl: string
    type: MediaType
    status: ProcessingStatusType
    title: string | null
    score: number | null
    isDangerous: boolean | null
    advice: string | null
    sections: AnalysisSectionResponse[]
    uploadedBy: string
    createdAt: string
    updatedAt: string
}
