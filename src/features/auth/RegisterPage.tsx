import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { authApi } from "@/features/auth/authApi"
import { PasswordStrengthIndicator } from "@/components/PasswordStrengthIndicator"
import styles from "@/styles/form.module.css"
import pageStyles from "@/styles/auth-page.module.css"

export function RegisterPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)

    const navigate = useNavigate()

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,16}$/

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!passwordRegex.test(password)) {
            setError(
                "Password must be 8-16 chars and include at least 1 lowercase, 1 uppercase, 1 number, and 1 special character"
            )
            return
        }

        try {
            await authApi.register(email, password)
            navigate("/login")
        } catch (err: any) {
            if (err.response?.status === 400) {
                setError("Invalid email or password format")
            } else {
                setError("Registration failed")
            }
        }
    }

    return (
        <div className={pageStyles.page}>
            <div className={styles.wrapper}>
                <h2 className={styles.title}>Register</h2>

                <form className={styles.form} onSubmit={handleRegister}>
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

                    <PasswordStrengthIndicator password={password} />

                    {error && <p className={styles.error}>{error}</p>}

                    <button className={styles.button} type="submit">
                        Register
                    </button>
                </form>

                <p className={styles.footerText}>
                    Hai già un account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    )
}