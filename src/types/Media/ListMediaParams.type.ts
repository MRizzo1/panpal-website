import { ProcessingStatusType } from './ProcessingStatus.type'

export default interface ListMediaParams {
    page?: number
    size?: number
    status?: ProcessingStatusType
    minScore?: number
    maxScore?: number
    isDangerous?: boolean
}
