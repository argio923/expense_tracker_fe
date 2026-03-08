import { Link } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import styles from "@/features/home/HomePage.module.css"

export function HomePage() {
    const user = useAuthStore((state) => state.user)

    return (
        <div className={styles.page}>
            <section className={styles.header}>
                <h1 className={styles.title}>Home</h1>
                <p className={styles.subtitle}>
                    Welcome back. This is the starting point of your expense tracker.
                </p>
            </section>

            <section className={styles.userCard}>
                <p className={styles.userLabel}>Logged in as</p>
                <p className={styles.userEmail}>{user?.email ?? "Unknown user"}</p>
            </section>

            <section className={styles.grid}>
                <div className={styles.card}>
                    <h2 className={styles.cardTitle}>Profile & Security</h2>
                    <p className={styles.cardText}>
                        Manage your account security and update your password.
                    </p>
                    <Link className={styles.cardLink} to="/change-password">
                        Go to change password
                    </Link>
                </div>

                <div className={styles.card}>
                    <h2 className={styles.cardTitle}>Expenses</h2>
                    <p className={styles.cardText}>
                        This section will contain your expenses management and summaries.
                    </p>
                    <span className={styles.cardLink}>Coming soon</span>
                </div>
            </section>
        </div>
    )
}