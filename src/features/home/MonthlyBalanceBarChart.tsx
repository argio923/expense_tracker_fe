import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend
} from "recharts"
import type { ExpenseResponse } from "@/types/expense"
import type { IncomeResponse } from "@/types/income"
import styles from "@/features/home/HomePage.module.css"

type MonthlyBalanceBarChartProps = {
    expenses: ExpenseResponse[]
    incomes: IncomeResponse[]
}

type WeeklyBucket = {
    label: string
    incomes: number
    expenses: number
    balance: number
}

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR"
    }).format(amount)
}

function getWeekOfMonth(day: number) {
    return Math.ceil(day / 7)
}

export function MonthlyBalanceBarChart({
                                           expenses,
                                           incomes
                                       }: MonthlyBalanceBarChartProps) {
    const buckets: WeeklyBucket[] = [
        { label: "Week 1", incomes: 0, expenses: 0, balance: 0 },
        { label: "Week 2", incomes: 0, expenses: 0, balance: 0 },
        { label: "Week 3", incomes: 0, expenses: 0, balance: 0 },
        { label: "Week 4", incomes: 0, expenses: 0, balance: 0 },
        { label: "Week 5", incomes: 0, expenses: 0, balance: 0 }
    ]

    for (const income of incomes) {
        const day = new Date(income.incomeDate).getDate()
        const weekIndex = getWeekOfMonth(day) - 1
        if (buckets[weekIndex]) {
            buckets[weekIndex].incomes += Number(income.amount)
        }
    }

    for (const expense of expenses) {
        const day = new Date(expense.expenseDate).getDate()
        const weekIndex = getWeekOfMonth(day) - 1
        if (buckets[weekIndex]) {
            buckets[weekIndex].expenses += Number(expense.amount)
        }
    }

    const data = buckets.map((bucket) => ({
        ...bucket,
        balance: bucket.incomes - bucket.expenses
    }))

    const hasData = data.some(
        (item) => item.incomes !== 0 || item.expenses !== 0 || item.balance !== 0
    )

    if (!hasData) {
        return (
            <div className={styles.chartEmptyWrapper}>
                <p className={styles.errorlessText}>
                    No monthly balance data available yet.
                </p>
            </div>
        )
    }

    return (
        <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={340}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="label" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" tickFormatter={(value) => `€${value}`} />
                    <Tooltip
                        formatter={(value, name) => {
                            const numericValue = Number(value ?? 0)

                            const label =
                                name === "incomes"
                                    ? "Incomes"
                                    : name === "expenses"
                                        ? "Expenses"
                                        : "Balance"

                            return [formatCurrency(numericValue), label]
                        }}
                        contentStyle={{
                            background: "#0f172a",
                            border: "1px solid #374151",
                            borderRadius: "12px",
                            color: "#f8fafc"
                        }}
                        itemStyle={{ color: "#f8fafc" }}
                        labelStyle={{ color: "#94a3b8" }}
                    />
                    <Legend />
                    <Bar dataKey="incomes" fill="#22c55e" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="expenses" fill="#ef4444" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="balance" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}