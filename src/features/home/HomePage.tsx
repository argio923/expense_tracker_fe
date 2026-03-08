import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import { expenseApi } from "@/features/expenses/expenseApi"
import type { ExpenseResponse } from "@/types/expense"
import styles from "@/features/home/HomePage.module.css"

function getCurrentMonthRange() {
    const today = new Date()

    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")

    return {
        dateFrom: `${year}-${month}-01`,
        dateTo: `${year}-${month}-${day}`
    }
}

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR"
    }).format(amount)
}

export function HomePage() {
    const user = useAuthStore((state) => state.user)
    const [expenses, setExpenses] = useState<ExpenseResponse[]>([])
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const loadSummary = async () => {
            try {
                const { dateFrom, dateTo } = getCurrentMonthRange()
                const data = await expenseApi.getList({ dateFrom, dateTo })
                setExpenses(data)
            } catch {
                setError("Failed to load monthly summary")
            }
        }

        loadSummary()
    }, [])

    const totalCurrentMonth = useMemo(() => {
        return expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
    }, [expenses])

    const mostUsedCategory = useMemo(() => {
        if (expenses.length === 0) return "No data"

        const counts = expenses.reduce<Record<string, number>>((acc, expense) => {
            acc[expense.category] = (acc[expense.category] ?? 0) + 1
            return acc
        }, {})

        return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
    }, [expenses])

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroMain}>
                    <h1 className={styles.heroTitle}>Welcome back</h1>
                    <p className={styles.heroText}>
                        Your workspace is ready. From here you can manage your{" "}
                        <span className={styles.highlight}>expenses</span>, update your
                        account security and monitor your current month activity.
                    </p>
                </div>

                <div className={styles.heroSide}>
                    <p className={styles.heroSideLabel}>Current user</p>
                    <p className={styles.heroSideValue}>{user?.email ?? "Unknown user"}</p>
                </div>
            </section>

            <section className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Current month total</p>
                    <p className={styles.statValue}>
                        {formatCurrency(totalCurrentMonth)}
                    </p>
                </div>

                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Expenses count</p>
                    <p className={styles.statValue}>{expenses.length}</p>
                </div>

                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Top category</p>
                    <p className={styles.statValue}>{mostUsedCategory}</p>
                </div>
            </section>

            {error && <p className={styles.error}>{error}</p>}

            <section className={styles.grid}>
                <div className={styles.card}>
                    <h2 className={styles.cardTitle}>Expenses</h2>
                    <p className={styles.cardText}>
                        Create new expenses and inspect the current month list with a cleaner
                        workflow.
                    </p>
                    <Link className={styles.cardLink} to="/expenses">
                        Go to expenses
                    </Link>
                </div>

                <div className={styles.card}>
                    <h2 className={styles.cardTitle}>Profile & Security</h2>
                    <p className={styles.cardText}>
                        Keep your account under control and change your password whenever you
                        need.
                    </p>
                    <Link className={styles.cardLink} to="/change-password">
                        Go to change password
                    </Link>
                </div>
            </section>
        </div>
    )
}