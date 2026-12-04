import type MediaResponse from '@/types/Media/MediaResponse.type'
import type MediasResponse from '@/types/Media/MediasResponse.type'

export const buildMedia = (
    overrides: Partial<MediaResponse> = {}
): MediaResponse => ({
    id: 'media-1',
    fileUrl: 'https://cdn.panpal.test/media-1.jpg',
    type: 'IMAGE',
    status: 'COMPLETED',
    title: 'Pasta carbonara',
    score: 4,
    isDangerous: false,
    advice: 'Lower the heat before adding the eggs.',
    sections: [],
    uploadedBy: 'user-1',
    createdAt: '2026-12-01T10:00:00Z',
    updatedAt: '2026-12-01T10:00:00Z',
    ...overrides,
})

export const buildMediaList = (
    medias: MediaResponse[] = [buildMedia()]
): MediasResponse => ({
    medias,
    totalDocuments: medias.length,
    totalPages: 1,
})
