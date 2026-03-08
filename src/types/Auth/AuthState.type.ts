import User from './User.type'

export default interface AuthState {
    user: User | null
    isLoading: boolean
    error: string | null
    login: (returnTo?: string) => Promise<void>
    logout: () => Promise<void>
    fetchUser: () => Promise<void>
    initialize: () => Promise<void>
}
