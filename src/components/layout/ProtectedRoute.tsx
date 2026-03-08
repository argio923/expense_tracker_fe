import React from "react"
import { Navigate } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"

type ProtectedRouteProps = {
    children: React.ReactElement
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const token = useAuthStore((state) => state.token)

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return children
}