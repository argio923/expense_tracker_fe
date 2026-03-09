import { Routes, Route } from "react-router-dom"
import { LoginPage } from "@/features/auth/LoginPage"
import { RegisterPage } from "@/features/auth/RegisterPage"
import { ChangePasswordPage } from "@/features/user/ChangePasswordPage"
import { HomePage } from "@/features/home/HomePage"
import { ExpensesPage } from "@/features/expenses/ExpensesPage"
import { ProtectedRoute } from "@/components/layout/ProtectedRoute"
import { AppLayout } from "@/components/layout/AppLayout"
import { IncomesPage } from "@/features/incomes/IncomesPage"

function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route
                element={
                    <ProtectedRoute>
                        <AppLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/" element={<HomePage />} />
                <Route path="/expenses" element={<ExpensesPage />} />
                <Route path="/incomes" element={<IncomesPage />} />
                <Route path="/change-password" element={<ChangePasswordPage />} />
            </Route>
        </Routes>
    )
}

export default App