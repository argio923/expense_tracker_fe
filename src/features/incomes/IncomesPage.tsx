import { useEffect, useMemo, useState } from "react"
import { incomeApi } from "@/features/incomes/incomeApi"
import { IncomeFormModal } from "@/features/incomes/IncomeFormModal"
import { IncomesCategoryPieChart } from "@/features/incomes/IncomesCategoryPieChart"
import {
    incomeCategories,
    type IncomeCategory,
    type IncomeResponse
} from "@/types/income"
import styles from "@/features/incomes/IncomesPage.module.css"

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

export function IncomesPage() {
    const [incomes, setIncomes] = useState<IncomeResponse[]>([])
    const [error, setError] = useState<string | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingIncome, setEditingIncome] = useState<IncomeResponse | null>(null)

    const [dateFrom, setDateFrom] = useState(getCurrentMonthRange().dateFrom)
    const [dateTo, setDateTo] = useState(getCurrentMonthRange().dateTo)
    const [selectedCategory, setSelectedCategory] = useState<IncomeCategory | "">("")

    const loadIncomes = async (
        customDateFrom?: string,
        customDateTo?: string,
        customCategory?: IncomeCategory | ""
    ) => {
        const params: {
            dateFrom: string
            dateTo: string
            category?: IncomeCategory
        } = {
            dateFrom: customDateFrom ?? dateFrom,
            dateTo: customDateTo ?? dateTo
        }

        const effectiveCategory =
            customCategory !== undefined ? customCategory : selectedCategory

        if (effectiveCategory) {
            params.category = effectiveCategory
        }

        const data = await incomeApi.getList(params)
        setIncomes(data)
    }

    useEffect(() => {
        loadIncomes().catch(() => {
            setError("Failed to load incomes")
        })
    }, [])

    const totalVisibleIncomes = useMemo(() => {
        return incomes.reduce((sum, income) => sum + Number(income.amount), 0)
    }, [incomes])

    const openCreateModal = () => {
        setEditingIncome(null)
        setIsModalOpen(true)
    }

    const openEditModal = (income: IncomeResponse) => {
        setEditingIncome(income)
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setEditingIncome(null)
        setIsModalOpen(false)
    }

    const handleApplyFilters = async () => {
        setError(null)

        if (dateFrom > dateTo) {
            setError("dateFrom cannot be after dateTo")
            return
        }

        try {
            await loadIncomes()
        } catch {
            setError("Failed to load incomes")
        }
    }

    const handleResetFilters = async () => {
        const currentMonth = getCurrentMonthRange()

        setDateFrom(currentMonth.dateFrom)
        setDateTo(currentMonth.dateTo)
        setSelectedCategory("")
        setError(null)

        try {
            await loadIncomes(currentMonth.dateFrom, currentMonth.dateTo, "")
        } catch {
            setError("Failed to load incomes")
        }
    }

    return (
        <div className={styles.page}>
            <section className={styles.summaryCard}>
                <div className={styles.summaryTop}>
                    <div>
                        <p className={styles.summaryLabel}>Current visible total incomes</p>
                        <p className={styles.summaryValue}>
                            {formatCurrency(totalVisibleIncomes)}
                        </p>
                    </div>

                    <button
                        className={styles.addButton}
                        onClick={openCreateModal}
                        aria-label="Create new income"
                        title="Create new income"
                    >
                        +
                    </button>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Category Distribution</h2>
                    <p className={styles.metaText}>Based on the currently visible incomes</p>
                </div>

                <IncomesCategoryPieChart incomes={incomes} />
            </section>

            <section className={styles.section}>
                <div className={styles.metaBar}>
                    <h2 className={styles.sectionTitle}>Filters</h2>
                    <p className={styles.metaText}>Filter incomes by date range and category</p>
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
                                setSelectedCategory(e.target.value as IncomeCategory | "")
                            }
                        >
                            <option value="">All categories</option>

                            {incomeCategories.map((item) => (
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
                    <h2 className={styles.sectionTitle}>Incomes List</h2>
                    <p className={styles.metaText}>{incomes.length} item(s)</p>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                {incomes.length === 0 ? (
                    <p className={styles.empty}>No incomes found for the selected filters.</p>
                ) : (
                    <div className={styles.list}>
                        {incomes.map((income) => (
                            <div key={income.id} className={styles.item}>
                                <div className={styles.itemTop}>
                                    <span className={styles.category}>{income.category}</span>
                                    <span className={styles.amount}>
                                        {formatCurrency(Number(income.amount))}
                                    </span>
                                </div>

                                <p className={styles.description}>{income.description}</p>

                                <div className={styles.itemBottom}>
                                    <p className={styles.date}>{income.incomeDate}</p>

                                    <button
                                        className={styles.editButton}
                                        onClick={() => openEditModal(income)}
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
                <IncomeFormModal
                    mode={editingIncome ? "edit" : "create"}
                    income={editingIncome}
                    onClose={closeModal}
                    onSaved={loadIncomes}
                />
            )}
        </div>
    )
}