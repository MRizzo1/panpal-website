import { httpClient } from '@/lib/httpClient'
import MediaResponse from '@/types/Media/MediaResponse.type'
import MediasResponse from '@/types/Media/MediasResponse.type'
import ListMediaParams from '@/types/Media/ListMediaParams.type'

export class MediaService {
    private baseUrl = '/api/media'

    async listMedia(params?: ListMediaParams): Promise<MediasResponse> {
        const searchParams = new URLSearchParams()
        if (params?.page !== undefined)
            searchParams.set('page', String(params.page))
        if (params?.size !== undefined)
            searchParams.set('size', String(params.size))
        if (params?.status) searchParams.set('status', params.status)
        if (params?.minScore !== undefined)
            searchParams.set('minScore', String(params.minScore))
        if (params?.maxScore !== undefined)
            searchParams.set('maxScore', String(params.maxScore))
        if (params?.isDangerous !== undefined)
            searchParams.set('isDangerous', String(params.isDangerous))

        const query = searchParams.toString()
        const url = query ? `${this.baseUrl}?${query}` : this.baseUrl

        const response = await httpClient.get<MediasResponse, undefined>(url)
        return response.data
    }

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
