import { NextRequest, NextResponse } from 'next/server'

import { auth0 } from '@/lib/auth0'
import { getRouteFetchError, httpClient } from '@/lib/httpClient'

import type MediasResponse from '@/types/Media/MediasResponse.type'

const API_URL = process.env.API_URL ?? 'http://localhost:8080'

export async function GET(request: NextRequest) {
    try {
        const session = await auth0.getSession()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { token: accessToken } = await auth0.getAccessToken()

        const { searchParams } = new URL(request.url)
        const queryString = searchParams.toString()
        const url = `${API_URL}/media${queryString ? `?${queryString}` : ''}`

        const response = await httpClient.get<MediasResponse, undefined>(url, {
            headers: { Authorization: `Bearer ${accessToken}` },
            withCredentials: false,
        })

        return NextResponse.json(response.data)
    } catch (error) {
        const routeError = getRouteFetchError(error)
        if (routeError) {
            return NextResponse.json(
                { error: routeError.message },
                { status: routeError.status }
            )
        }

        console.error('Error listing media:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
