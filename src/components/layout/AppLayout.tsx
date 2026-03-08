import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import styles from "@/components/layout/AppLayout.module.css"

function getPageTitle(pathname: string) {
    if (pathname === "/expenses") {
        return {
            title: "Expenses",
            subtitle: "Track and manage your current month expenses"
        }
    }

    if (pathname === "/change-password") {
        return {
            title: "Change Password",
            subtitle: "Keep your account secure"
        }
    }

    return {
        title: "Dashboard",
        subtitle: "Overview of your personal finance workspace"
    }
}

export function AppLayout() {
    const user = useAuthStore((state) => state.user)
    const logout = useAuthStore((state) => state.logout)
    const navigate = useNavigate()
    const location = useLocation()

    const pageInfo = getPageTitle(location.pathname)

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <div className={styles.page}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <div className={styles.brandBlock}>
                        <h1 className={styles.brandTitle}>Expense Tracker</h1>
                        <p className={styles.brandSubtitle}>Personal finance dashboard</p>
                    </div>

                    <nav className={styles.nav}>
                        <Link to="/">Home</Link>
                        <Link to="/expenses">Expenses</Link>
                        <Link to="/change-password">Change password</Link>
                    </nav>
                </div>

                <div className={styles.sidebarBottom}>
                    <div className={styles.userCard}>
                        <p className={styles.userLabel}>Logged in as</p>
                        <p className={styles.email}>{user?.email ?? "Unknown user"}</p>
                    </div>

                    <button className={styles.logoutButton} onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </aside>

            <div className={styles.content}>
                <header className={styles.topbar}>
                    <div className={styles.topbarTitleBlock}>
                        <h2 className={styles.topbarTitle}>{pageInfo.title}</h2>
                        <p className={styles.topbarSubtitle}>{pageInfo.subtitle}</p>
                    </div>
                </header>

                <main className={styles.main}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}