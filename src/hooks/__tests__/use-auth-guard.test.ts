import { renderHook } from '@testing-library/react'
import { useUser } from '@auth0/nextjs-auth0/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useAuthGuard } from '../use-auth-guard'

vi.mock('@auth0/nextjs-auth0/client', () => ({
    useUser: vi.fn(),
}))

const mockUseUser = (state: { user?: object; isLoading: boolean }) =>
    vi
        .mocked(useUser)
        .mockReturnValue(state as unknown as ReturnType<typeof useUser>)

describe('useAuthGuard', () => {
    const originalLocation = window.location

    beforeEach(() => {
        vi.clearAllMocks()
        Object.defineProperty(window, 'location', {
            configurable: true,
            value: { href: '/dashboard' },
        })
    })

    afterEach(() => {
        Object.defineProperty(window, 'location', {
            configurable: true,
            value: originalLocation,
        })
    })

    it('waits while the session is loading', () => {
        mockUseUser({ user: undefined, isLoading: true })

        const { result } = renderHook(() => useAuthGuard())

        expect(window.location.href).toBe('/dashboard')
        expect(result.current).toEqual({
            user: undefined,
            isLoading: true,
            isAuthenticated: false,
        })
    })

    it('redirects to login when there is no user', () => {
        mockUseUser({ user: undefined, isLoading: false })

        const { result } = renderHook(() => useAuthGuard())

        expect(window.location.href).toBe('/login')
        expect(result.current.isAuthenticated).toBe(false)
    })

    it('lets an authenticated user through', () => {
        const user = { sub: 'auth0|user-1', email: 'cook@panpal.test' }
        mockUseUser({ user, isLoading: false })

        const { result } = renderHook(() => useAuthGuard())

        expect(window.location.href).toBe('/dashboard')
        expect(result.current).toEqual({
            user,
            isLoading: false,
            isAuthenticated: true,
        })
    })

    it('redirects once loading finishes without a user', () => {
        mockUseUser({ user: undefined, isLoading: true })
        const { rerender } = renderHook(() => useAuthGuard())
        expect(window.location.href).toBe('/dashboard')

        mockUseUser({ user: undefined, isLoading: false })
        rerender()

        expect(window.location.href).toBe('/login')
    })
})
