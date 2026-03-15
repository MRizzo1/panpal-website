import MediaResponse from './MediaResponse.type'

export default interface MediasResponse {
    medias: MediaResponse[]
    totalDocuments: number
    totalPages: number
}
