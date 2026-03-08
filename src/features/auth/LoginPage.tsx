import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import { authApi } from "@/features/auth/authApi"
import { userApi } from "@/features/user/userApi"
import styles from "@/styles/form.module.css"
import pageStyles from "@/styles/auth-page.module.css"

export function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)

    const setToken = useAuthStore((state) => state.setToken)
    const setUser = useAuthStore((state) => state.setUser)
    const navigate = useNavigate()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        try {
            const data = await authApi.login(email, password)
            setToken(data.accessToken)

            const user = await userApi.getMe()
            setUser(user)

            navigate("/")
        } catch {
            setError("Invalid credentials")
        }
    }

    return (
        <div className={pageStyles.page}>
            <div className={styles.wrapper}>
                <h2 className={styles.title}>Login</h2>

                <form className={styles.form} onSubmit={handleLogin}>
                    <div className={styles.field}>
                        <label className={styles.label}>Email</label>
                        <input
                            className={styles.input}
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Password</label>
                        <input
                            className={styles.input}
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    <button className={styles.button} type="submit">
                        Login
                    </button>
                </form>

                <p className={styles.footerText}>
                    Non hai un account? <Link to="/register">Registrati</Link>
                </p>
            </div>
        </div>
    )
}