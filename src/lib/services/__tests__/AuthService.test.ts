import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { httpClient } from '@/lib/httpClient'
import { buildFetchResponse } from '@/test/factories/fetch-response'
import { buildUser } from '@/test/factories/user'

import { AuthService } from '../AuthService'

vi.mock('@/lib/httpClient', () => ({
    httpClient: {
        get: vi.fn(),
        put: vi.fn(),
    },
}))

const http = vi.mocked(httpClient)

describe('AuthService', () => {
    let service: AuthService

    beforeEach(() => {
        vi.clearAllMocks()
        service = new AuthService()
    })

    describe('getCurrentUser', () => {
        it('fetches the user from the auth proxy route', async () => {
            const user = buildUser()
            http.get.mockResolvedValue(buildFetchResponse(user))

            const result = await service.getCurrentUser()

            expect(http.get).toHaveBeenCalledWith('/api/auth/me')
            expect(result).toEqual(user)
        })

        it('propagates errors when the user is not authenticated', async () => {
            const error = new Error('HTTP 401')
            http.get.mockRejectedValue(error)

            await expect(service.getCurrentUser()).rejects.toBe(error)
        })
    })

    describe('updateUser', () => {
        it('puts the changes to the auth proxy route', async () => {
            const user = buildUser({ displayName: 'Chef Ana' })
            http.put.mockResolvedValue(buildFetchResponse(user))

            const result = await service.updateUser({ displayName: 'Chef Ana' })

            expect(http.put).toHaveBeenCalledWith('/api/auth/me', {
                displayName: 'Chef Ana',
            })
            expect(result).toEqual(user)
        })
    })

    describe('redirects', () => {
        const originalLocation = window.location

        beforeEach(() => {
            Object.defineProperty(window, 'location', {
                configurable: true,
                value: { href: '' },
            })
        })

        afterEach(() => {
            Object.defineProperty(window, 'location', {
                configurable: true,
                value: originalLocation,
            })
        })

        it('login redirects to Auth0 with the dashboard as default return path', async () => {
            await service.login()

            expect(window.location.href).toBe(
                '/auth/login?returnTo=%2Fdashboard'
            )
        })

        it('login encodes a custom return path', async () => {
            await service.login('/analysis/1?tab=tips')

            expect(window.location.href).toBe(
                '/auth/login?returnTo=%2Fanalysis%2F1%3Ftab%3Dtips'
            )
        })

        it('logout redirects to the Auth0 logout route', async () => {
            await service.logout()

            expect(window.location.href).toBe('/auth/logout')
        })
    })
})
