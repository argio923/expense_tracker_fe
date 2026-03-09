import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import styles from "@/components/layout/AppLayout.module.css"

function getPageTitle(pathname: string) {
    if (pathname === "/expenses") {
        return {
            title: "Expenses",
            subtitle: "Track, filter and manage your monthly outgoing transactions"
        }
    }

    if (pathname === "/incomes") {
        return {
            title: "Incomes",
            subtitle: "Monitor incoming money and keep your monthly overview updated"
        }
    }

    if (pathname === "/change-password") {
        return {
            title: "Security",
            subtitle: "Update your password and keep your account protected"
        }
    }

    return {
        title: "Dashboard",
        subtitle: "Overview of your monthly finance activity"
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

    const isActive = (path: string) => location.pathname === path

    return (
        <div className={styles.page}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarTop}>
                    <div className={styles.brandBlock}>
                        <div className={styles.brandIcon}>€</div>

                        <div>
                            <h1 className={styles.brandTitle}>Expense Tracker</h1>
                            <p className={styles.brandSubtitle}>Personal finance workspace</p>
                        </div>
                    </div>

                    <nav className={styles.nav}>
                        <Link
                            to="/"
                            className={`${styles.navLink} ${isActive("/") ? styles.navLinkActive : ""}`}
                        >
                            <span className={styles.navLabel}>Home</span>
                            <span className={styles.navHint}>Overview</span>
                        </Link>

                        <Link
                            to="/expenses"
                            className={`${styles.navLink} ${isActive("/expenses") ? styles.navLinkActive : ""}`}
                        >
                            <span className={styles.navLabel}>Expenses</span>
                            <span className={styles.navHint}>Outgoing</span>
                        </Link>

                        <Link
                            to="/incomes"
                            className={`${styles.navLink} ${isActive("/incomes") ? styles.navLinkActive : ""}`}
                        >
                            <span className={styles.navLabel}>Incomes</span>
                            <span className={styles.navHint}>Incoming</span>
                        </Link>

                        <Link
                            to="/change-password"
                            className={`${styles.navLink} ${isActive("/change-password") ? styles.navLinkActive : ""}`}
                        >
                            <span className={styles.navLabel}>Security</span>
                            <span className={styles.navHint}>Account</span>
                        </Link>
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
                        <p className={styles.topbarEyebrow}>Workspace</p>
                        <h2 className={styles.topbarTitle}>{pageInfo.title}</h2>
                        <p className={styles.topbarSubtitle}>{pageInfo.subtitle}</p>
                    </div>

                    <div className={styles.topbarUserBadge}>
                        <span className={styles.topbarUserDot} />
                        <span className={styles.topbarUserText}>
              {user?.email ?? "Unknown user"}
            </span>
                    </div>
                </header>

                <main className={styles.main}>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}