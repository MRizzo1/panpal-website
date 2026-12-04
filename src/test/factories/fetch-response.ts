import type FetchResponse from '@/types/Fetch/FetchResponse.type'

export const buildFetchResponse = <T>(
    data: T,
    status = 200
): FetchResponse<T> => ({
    data,
    status,
    statusText: 'OK',
    headers: new Headers(),
})
