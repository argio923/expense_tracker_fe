import { useEffect, useMemo, useState } from "react"
import { expenseApi } from "@/features/expenses/expenseApi"
import { ExpenseFormModal } from "@/features/expenses/ExpenseFormModal"
import { ExpensesCategoryPieChart } from "@/features/expenses/ExpensesCategoryPieChart"
import {
    expenseCategories,
    type ExpenseCategory,
    type ExpenseResponse
} from "@/types/expense"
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
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingExpense, setEditingExpense] = useState<ExpenseResponse | null>(null)

    const [dateFrom, setDateFrom] = useState(getCurrentMonthRange().dateFrom)
    const [dateTo, setDateTo] = useState(getCurrentMonthRange().dateTo)
    const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | "">("")

    const loadExpenses = async (
        customDateFrom?: string,
        customDateTo?: string,
        customCategory?: ExpenseCategory | ""
    ) => {
        const params: {
            dateFrom: string
            dateTo: string
            category?: ExpenseCategory
        } = {
            dateFrom: customDateFrom ?? dateFrom,
            dateTo: customDateTo ?? dateTo
        }

        const effectiveCategory =
            customCategory !== undefined ? customCategory : selectedCategory

        if (effectiveCategory) {
            params.category = effectiveCategory
        }

        const data = await expenseApi.getList(params)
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

    const openCreateModal = () => {
        setEditingExpense(null)
        setIsModalOpen(true)
    }

    const openEditModal = (expense: ExpenseResponse) => {
        setEditingExpense(expense)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setEditingExpense(null)
        setIsModalOpen(false)
    }

    const handleApplyFilters = async () => {
        setError(null)

        if (dateFrom > dateTo) {
            setError("dateFrom cannot be after dateTo")
            return
        }

        try {
            await loadExpenses()
        } catch {
            setError("Failed to load expenses")
        }
    }

    const handleResetFilters = async () => {
        const currentMonth = getCurrentMonthRange()

        setDateFrom(currentMonth.dateFrom)
        setDateTo(currentMonth.dateTo)
        setSelectedCategory("")
        setError(null)

        try {
            await loadExpenses(currentMonth.dateFrom, currentMonth.dateTo, "")
        } catch {
            setError("Failed to load expenses")
        }
    }

    return (
        <div className={styles.page}>
            <section className={styles.summaryCard}>
                <div className={styles.summaryTop}>
                    <div>
                        <p className={styles.summaryLabel}>Current visible total expenses</p>
                        <p className={styles.summaryValue}>
                            {formatCurrency(totalCurrentMonth)}
                        </p>
                    </div>

                    <button
                        className={styles.addButton}
                        onClick={openCreateModal}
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
                    <p className={styles.metaText}>Based on the currently visible expenses</p>
                </div>

                <ExpensesCategoryPieChart expenses={expenses} />
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Filters</h2>
                    <p className={styles.metaText}>Filter expenses by date range and category</p>
                </div>

                <div className={styles.filtersGrid}>
                    <div className={styles.field}>
                        <label className={styles.label}>Date from</label>
                        <input
                            className={styles.input}
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Date to</label>
                        <input
                            className={styles.input}
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Category</label>
                        <select
                            className={styles.select}
                            value={selectedCategory}
                            onChange={(e) =>
                                setSelectedCategory(e.target.value as ExpenseCategory | "")
                            }
                        >
                            <option value="">All categories</option>

                            {expenseCategories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className={styles.filtersActions}>
                    <button className={styles.button} onClick={handleApplyFilters}>
                        Apply filters
                    </button>

                    <button className={styles.secondaryButton} onClick={handleResetFilters}>
                        Reset
                    </button>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Expenses List</h2>
                    <p className={styles.metaText}>{expenses.length} item(s)</p>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                {expenses.length === 0 ? (
                    <p className={styles.empty}>No expenses found for the selected filters.</p>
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

                                <div className={styles.itemBottom}>
                                    <p className={styles.date}>{expense.expenseDate}</p>

                                    <button
                                        className={styles.editButton}
                                        onClick={() => openEditModal(expense)}
                                    >
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {isModalOpen && (
                <ExpenseFormModal
                    mode={editingExpense ? "edit" : "create"}
                    expense={editingExpense}
                    onClose={closeModal}
                    onSaved={loadExpenses}
                />
            )}
        </div>
    )
}