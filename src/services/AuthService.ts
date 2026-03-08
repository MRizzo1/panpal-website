import { httpClient } from '@/lib/httpClient'
import User from '@/types/Auth/User.type'

export class AuthService {
    // Get current authenticated user via Next.js API proxy
    async getCurrentUser(): Promise<User> {
        const response = await httpClient.get<User, undefined>('/api/auth/me')
        return response.data
    }

    // Update current user
    async updateUser(data: {
        email?: string
        displayName?: string
    }): Promise<User> {
        const response = await httpClient.put<
            User,
            { email?: string; displayName?: string }
        >('/api/auth/me', data)
        return response.data
    }

    // Login redirect
    async login(returnTo: string = '/dashboard') {
        window.location.href = `/auth/login?returnTo=${encodeURIComponent(returnTo)}`
    }

    // Logout
    async logout() {
        window.location.href = '/auth/logout'
    }
}

export const authService = new AuthService()
