import { create } from "zustand"

type AuthState = {
    token: string | null
    user: User | null
    setToken: (token: string) => void
    setUser: (user: User) => void
    logout: () => void
}

export type User = {
    id: string
    email: string
    role: string
    createdAt: string
}

export const useAuthStore = create<AuthState>((set) => ({
    token: null,
    user: null,

    setToken: (token) => set({ token }),
    setUser: (user) => set({ user }),

    logout: () => set({ token: null })
}))