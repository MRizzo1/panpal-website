import User from './User.type'

export default interface AuthContextType {
    user: User | null
    isLoading: boolean
    error: Error | null
    refreshUser: () => Promise<void>
}
