import { NextResponse } from 'next/server'

import { auth0 } from '@/lib/auth0'
import { getRouteFetchError, httpClient } from '@/lib/httpClient'

import type User from '@/types/Auth/User.type'

const API_URL = process.env.API_URL ?? 'http://localhost:8080'

export async function GET() {
    try {
        const session = await auth0.getSession()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { token: accessToken } = await auth0.getAccessToken()

        const response = await httpClient.get<User, undefined>(
            `${API_URL}/auth/me`,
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

        console.error('Error fetching current user:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function PUT(request: Request) {
    try {
        const session = await auth0.getSession()
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { token: accessToken } = await auth0.getAccessToken()
        const body: { email?: string; displayName?: string } =
            await request.json()

        const response = await httpClient.put<
            User,
            { email?: string; displayName?: string }
        >(`${API_URL}/auth/me`, body, {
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

        console.error('Error updating user:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
