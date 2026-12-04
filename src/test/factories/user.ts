import type User from '@/types/Auth/User.type'

export const buildUser = (overrides: Partial<User> = {}): User => ({
    id: 'user-1',
    auth0Id: 'auth0|user-1',
    email: 'cook@panpal.test',
    displayName: 'Test Cook',
    createdAt: '2026-12-01T10:00:00Z',
    updatedAt: '2026-12-01T10:00:00Z',
    ...overrides,
})
