import { useEffect, useState } from "react"
import { incomeApi } from "@/features/incomes/incomeApi"
import {
    incomeCategories,
    type IncomeCategory,
    type IncomeResponse
} from "@/types/income"
import styles from "@/features/incomes/IncomesPage.module.css"

type IncomeFormModalProps = {
    mode: "create" | "edit"
    income?: IncomeResponse | null
    onClose: () => void
    onSaved: () => Promise<void>
}

function getToday() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
}

export function IncomeFormModal({
                                    mode,
                                    income,
                                    onClose,
                                    onSaved
                                }: IncomeFormModalProps) {
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState<IncomeCategory>("SALARY")
    const [description, setDescription] = useState("")
    const [incomeDate, setIncomeDate] = useState(getToday())
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (mode === "edit" && income) {
            setAmount(String(income.amount))
            setCategory(income.category)
            setDescription(income.description)
            setIncomeDate(income.incomeDate)
        } else {
            setAmount("")
            setCategory("SALARY")
            setDescription("")
            setIncomeDate(getToday())
        }
    }, [mode, income])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        const parsedAmount = Number(amount)

        if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
            setError("Amount must be greater than 0")
            return
        }

        if (!/^\d+(\.\d{1,2})?$/.test(amount)) {
            setError("Amount must have at most 2 decimal places")
            return
        }

        if (!description.trim()) {
            setError("Description is required")
            return
        }

        if (description.length > 500) {
            setError("Description must be at most 500 characters")
            return
        }

        const today = getToday()
        if (incomeDate > today) {
            setError("Income date cannot be in the future")
            return
        }

        try {
            setLoading(true)

            if (mode === "edit" && income) {
                await incomeApi.update({
                    id: income.id,
                    amount: parsedAmount,
                    category,
                    description: description.trim(),
                    incomeDate
                })
            } else {
                await incomeApi.create({
                    amount: parsedAmount,
                    category,
                    description: description.trim(),
                    incomeDate
                })
            }

            await onSaved()
            onClose()
        } catch {
            setError(mode === "edit" ? "Failed to update income" : "Failed to create income")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                    <div>
                        <h2 className={styles.modalTitle}>
                            {mode === "edit" ? "Edit Income" : "New Income"}
                        </h2>
                        <p className={styles.modalSubtitle}>
                            {mode === "edit"
                                ? "Update an existing income"
                                : "Add a new income to the current month"}
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.modalCloseButton}
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label className={styles.label}>Amount</label>
                        <input
                            className={styles.input}
                            type="number"
                            step="0.01"
                            min="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Category</label>
                        <select
                            className={styles.select}
                            value={category}
                            onChange={(e) => setCategory(e.target.value as IncomeCategory)}
                            required
                        >
                            {incomeCategories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.textarea}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={500}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Income date</label>
                        <input
                            className={styles.input}
                            type="date"
                            value={incomeDate}
                            onChange={(e) => setIncomeDate(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    <div className={styles.modalActions}>
                        <button
                            type="button"
                            className={styles.secondaryButton}
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button className={styles.button} type="submit" disabled={loading}>
                            {loading
                                ? mode === "edit"
                                    ? "Saving..."
                                    : "Creating..."
                                : mode === "edit"
                                    ? "Save changes"
                                    : "Create income"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}