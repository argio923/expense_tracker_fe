import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { useAuthStore } from "@/features/auth/useAuthStore"
import { expenseApi } from "@/features/expenses/expenseApi"
import { incomeApi } from "@/features/incomes/incomeApi"
import { MonthlyBalanceBarChart } from "@/features/home/MonthlyBalanceBarChart"
import type { ExpenseResponse } from "@/types/expense"
import type { IncomeResponse } from "@/types/income"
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
    const [incomes, setIncomes] = useState<IncomeResponse[]>([])
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const loadSummary = async () => {
            try {
                const { dateFrom, dateTo } = getCurrentMonthRange()

                const [expensesData, incomesData] = await Promise.all([
                    expenseApi.getList({ dateFrom, dateTo }),
                    incomeApi.getList({ dateFrom, dateTo })
                ])

                setExpenses(expensesData)
                setIncomes(incomesData)
            } catch {
                setError("Failed to load monthly summary")
            }
        }

        loadSummary()
    }, [])

    const totalCurrentMonthExpenses = useMemo(() => {
        return expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
    }, [expenses])

    const totalCurrentMonthIncomes = useMemo(() => {
        return incomes.reduce((sum, income) => sum + Number(income.amount), 0)
    }, [incomes])

    const currentMonthBalance = useMemo(() => {
        return totalCurrentMonthIncomes - totalCurrentMonthExpenses
    }, [totalCurrentMonthIncomes, totalCurrentMonthExpenses])

    const balanceClassName =
        currentMonthBalance >= 0 ? styles.positiveBalance : styles.negativeBalance

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroMain}>
                    <p className={styles.heroEyebrow}>Monthly overview</p>
                    <h1 className={styles.heroTitle}>Welcome back</h1>
                    <p className={styles.heroText}>
                        Keep track of your <span className={styles.highlight}>expenses</span>,
                        your <span className={styles.highlight}>incomes</span> and your
                        monthly balance with a cleaner dashboard-style overview.
                    </p>
                </div>

                <div className={styles.heroSide}>
                    <p className={styles.heroSideLabel}>Current user</p>
                    <p className={styles.heroSideValue}>{user?.email ?? "Unknown user"}</p>
                </div>
            </section>

            <section className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Current month expenses</p>
                    <p className={styles.statValue}>
                        {formatCurrency(totalCurrentMonthExpenses)}
                    </p>
                </div>

                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Current month incomes</p>
                    <p className={styles.statValue}>
                        {formatCurrency(totalCurrentMonthIncomes)}
                    </p>
                </div>

                <div className={styles.statCard}>
                    <p className={styles.statLabel}>Current month balance</p>
                    <p className={`${styles.statValue} ${balanceClassName}`}>
                        {formatCurrency(currentMonthBalance)}
                    </p>
                </div>
            </section>

            {error && <p className={styles.error}>{error}</p>}

            <section className={styles.chartCard}>
                <div className={styles.chartHeader}>
                    <div>
                        <p className={styles.chartEyebrow}>Trend</p>
                        <h2 className={styles.cardTitle}>Monthly Balance Trend</h2>
                        <p className={styles.cardText}>
                            Weekly overview of incomes, expenses and net balance for the current month.
                        </p>
                    </div>
                </div>

                <MonthlyBalanceBarChart expenses={expenses} incomes={incomes} />
            </section>

            <section className={styles.grid}>
                <div className={styles.card}>
                    <div className={styles.cardIcon}>↘</div>
                    <h2 className={styles.cardTitle}>Expenses</h2>
                    <p className={styles.cardText}>
                        Create new expenses, inspect the current month list and analyze where
                        your money is going.
                    </p>
                    <Link className={styles.cardLink} to="/expenses">
                        Open expenses
                    </Link>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardIcon}>↗</div>
                    <h2 className={styles.cardTitle}>Incomes</h2>
                    <p className={styles.cardText}>
                        Track salaries, reimbursements, benefits and other income sources for
                        the current month.
                    </p>
                    <Link className={styles.cardLink} to="/incomes">
                        Open incomes
                    </Link>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardIcon}>⟡</div>
                    <h2 className={styles.cardTitle}>Profile & Security</h2>
                    <p className={styles.cardText}>
                        Keep your account under control and change your password whenever you need.
                    </p>
                    <Link className={styles.cardLink} to="/change-password">
                        Open security
                    </Link>
                </div>
            </section>
        </div>
    )
}