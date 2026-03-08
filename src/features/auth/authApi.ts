import { http } from "@/api/http"
import type { LoginResponse } from "@/types/auth"
import type {UserResponse} from "@/types/user.ts";

export const authApi = {
    login: async (email: string, password: string) => {
        const res = await http.post<LoginResponse>("/auth/login", {
            email,
            password
        })
        return res.data
    },

    register: async (email: string, password: string) => {
        const res = await http.post<UserResponse>("/auth/new-user", {
            email,
            password
        })
        return res.data
    }
}