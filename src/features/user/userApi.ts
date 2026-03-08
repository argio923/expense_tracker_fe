import { http } from "@/api/http"
import type { User } from "@/features/auth/useAuthStore"

export const userApi = {
    getMe: async () => {
        const res = await http.get<User>("/users/me")
        return res.data
    },

    updatePassword: async (oldPassword: string, newPassword: string) => {
        const res = await http.patch("/users/password-update", {
            oldPassword,
            newPassword
        })
        return res.data
    }
}