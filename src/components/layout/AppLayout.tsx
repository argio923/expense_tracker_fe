import { Link, Outlet, useNavigate } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import styles from "@/components/layout/AppLayout.module.css"

export function AppLayout() {
    const user = useAuthStore((state) => state.user)
    const logout = useAuthStore((state) => state.logout)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <nav className={styles.nav}>
                    <Link to="/">Home</Link>
                    <Link to="/change-password">Change password</Link>
                </nav>

                <div className={styles.right}>
                    {user && <span className={styles.email}>{user.email}</span>}
                    <button className={styles.logoutButton} onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    )
}