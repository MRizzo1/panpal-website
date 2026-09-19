import { create } from 'zustand'
import { authService } from '@/lib/services/AuthService'
import AuthState from '@/types/Auth/AuthState.type'

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isLoading: false,
    error: null,

    login: async (returnTo = '/dashboard') => {
        try {
            set({ isLoading: true, error: null })
            await authService.login(returnTo)
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Login failed',
                isLoading: false,
            })
            throw error
        }
    },

    logout: async () => {
        try {
            set({ isLoading: true, error: null })
            await authService.logout()
            set({ user: null, isLoading: false })
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Logout failed',
                isLoading: false,
            })
            throw error
        }
    },

    fetchUser: async () => {
        try {
            set({ isLoading: true, error: null })
            const user = await authService.getCurrentUser()
            set({ user, isLoading: false })
        } catch (error) {
            set({
                user: null,
                error:
                    error instanceof Error
                        ? error.message
                        : 'Failed to fetch user',
                isLoading: false,
            })
        }
    },

    initialize: async () => {
        if (typeof window === 'undefined') return

        const { fetchUser } = get()
        await fetchUser()
    },
}))
