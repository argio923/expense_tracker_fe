import { useState } from "react"
import { expenseApi } from "@/features/expenses/expenseApi"
import {
    expenseCategories,
    type ExpenseCategory
} from "@/types/expense"
import styles from "@/features/expenses/ExpensesPage.module.css"

type CreateExpenseModalProps = {
    onClose: () => void
    onCreated: () => Promise<void>
}

function getToday() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")

    return `${year}-${month}-${day}`
}

export function CreateExpenseModal({
                                       onClose,
                                       onCreated
                                   }: CreateExpenseModalProps) {
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState<ExpenseCategory>("FOOD")
    const [description, setDescription] = useState("")
    const [expenseDate, setExpenseDate] = useState(getToday())
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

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
        if (expenseDate > today) {
            setError("Expense date cannot be in the future")
            return
        }

        try {
            setLoading(true)

            await expenseApi.create({
                amount: parsedAmount,
                category,
                description: description.trim(),
                expenseDate
            })

            await onCreated()
            onClose()
        } catch {
            setError("Failed to create expense")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
            >
                <div className={styles.modalHeader}>
                    <div>
                        <h2 className={styles.modalTitle}>New Expense</h2>
                        <p className={styles.modalSubtitle}>
                            Add a new expense to the current month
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
                            onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                            required
                        >
                            {expenseCategories.map((item) => (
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
                        <label className={styles.label}>Expense date</label>
                        <input
                            className={styles.input}
                            type="date"
                            value={expenseDate}
                            onChange={(e) => setExpenseDate(e.target.value)}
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
                            {loading ? "Saving..." : "Create expense"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}