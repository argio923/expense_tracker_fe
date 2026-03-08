import { useEffect, useMemo, useState } from "react"
import { expenseApi } from "@/features/expenses/expenseApi"
import { CreateExpenseModal } from "@/features/expenses/CreateExpenseModal"
import { ExpensesCategoryPieChart } from "@/features/expenses/ExpensesCategoryPieChart"
import type { ExpenseResponse } from "@/types/expense"
import styles from "@/features/expenses/ExpensesPage.module.css"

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

export function ExpensesPage() {
    const [expenses, setExpenses] = useState<ExpenseResponse[]>([])
    const [error, setError] = useState<string | null>(null)
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

    const loadExpenses = async () => {
        const { dateFrom, dateTo } = getCurrentMonthRange()
        const data = await expenseApi.getList({ dateFrom, dateTo })
        setExpenses(data)
    }

    useEffect(() => {
        loadExpenses().catch(() => {
            setError("Failed to load expenses")
        })
    }, [])

    const totalCurrentMonth = useMemo(() => {
        return expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
    }, [expenses])

    return (
        <div className={styles.page}>
            <section className={styles.summaryCard}>
                <div className={styles.summaryTop}>
                    <div>
                        <p className={styles.summaryLabel}>Current month total expenses</p>
                        <p className={styles.summaryValue}>
                            {formatCurrency(totalCurrentMonth)}
                        </p>
                    </div>

                    <button
                        className={styles.addButton}
                        onClick={() => setIsCreateModalOpen(true)}
                        aria-label="Create new expense"
                        title="Create new expense"
                    >
                        +
                    </button>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Category Distribution</h2>
                    <p className={styles.metaText}>Current month breakdown</p>
                </div>

                <ExpensesCategoryPieChart expenses={expenses} />
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Current Month List</h2>
                    <p className={styles.metaText}>{expenses.length} item(s)</p>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                {expenses.length === 0 ? (
                    <p className={styles.empty}>No expenses found for the current month.</p>
                ) : (
                    <div className={styles.list}>
                        {expenses.map((expense) => (
                            <div key={expense.id} className={styles.item}>
                                <div className={styles.itemTop}>
                                    <span className={styles.category}>{expense.category}</span>
                                    <span className={styles.amount}>
                    {formatCurrency(Number(expense.amount))}
                  </span>
                                </div>

                                <p className={styles.description}>{expense.description}</p>
                                <p className={styles.date}>{expense.expenseDate}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {isCreateModalOpen && (
                <CreateExpenseModal
                    onClose={() => setIsCreateModalOpen(false)}
                    onCreated={loadExpenses}
                />
            )}
        </div>
    )
}