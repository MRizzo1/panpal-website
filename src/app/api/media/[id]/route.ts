import { NextRequest, NextResponse } from 'next/server'

import { auth0 } from '@/lib/auth0'
import { getRouteFetchError, httpClient } from '@/lib/httpClient'

import type MediaResponse from '@/types/Media/MediaResponse.type'

const API_URL = process.env.API_URL ?? 'http://localhost:8080'

export async function GET(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth0.getSession()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { token: accessToken } = await auth0.getAccessToken()
        const { id } = await params

        const response = await httpClient.get<MediaResponse, undefined>(
            `${API_URL}/media/${id}`,
            {
                headers: { Authorization: `Bearer ${accessToken}` },
                withCredentials: false,
            }
        )

        return NextResponse.json(response.data)
    } catch (error) {
        const routeError = getRouteFetchError(error)
        if (routeError) {
            return NextResponse.json(
                { error: routeError.message },
                { status: routeError.status }
            )
        }

        console.error('Error fetching media:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function DELETE(
    _request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth0.getSession()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { token: accessToken } = await auth0.getAccessToken()
        const { id } = await params

        await httpClient.delete(`${API_URL}/media/${id}`, {
            headers: { Authorization: `Bearer ${accessToken}` },
            withCredentials: false,
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        const routeError = getRouteFetchError(error)
        if (routeError) {
            return NextResponse.json(
                { error: routeError.message },
                { status: routeError.status }
            )
        }

        console.error('Error deleting media:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
