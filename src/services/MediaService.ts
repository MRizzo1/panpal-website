import { httpClient } from '@/lib/httpClient'
import MediaResponse from '@/types/Media/MediaResponse.type'

export class MediaService {
    private baseUrl = '/api/media'

    async uploadMedia(file: File): Promise<MediaResponse> {
        const formData = new FormData()
        formData.append('file', file)

        const response = await httpClient.post<MediaResponse, FormData>(
            `${this.baseUrl}/upload`,
            formData
        )
        return response.data
    }

    async getMedia(id: string): Promise<MediaResponse> {
        const response = await httpClient.get<MediaResponse, undefined>(
            `${this.baseUrl}/${id}`
        )
        return response.data
    }

    async reanalyzeMedia(id: string): Promise<MediaResponse> {
        const response = await httpClient.post<MediaResponse, undefined>(
            `${this.baseUrl}/${id}/analyze`
        )
        return response.data
    }

    async deleteMedia(id: string): Promise<void> {
        await httpClient.delete(`${this.baseUrl}/${id}`)
    }
}

export const mediaService = new MediaService()
