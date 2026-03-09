import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import type { ExpenseResponse } from "@/types/expense"
import styles from "@/features/expenses/ExpensesPage.module.css"

type ExpensesCategoryPieChartProps = {
    expenses: ExpenseResponse[]
}

const COLORS = [
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#f97316"
]

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR"
    }).format(amount)
}

export function ExpensesCategoryPieChart({
                                             expenses
                                         }: ExpensesCategoryPieChartProps) {
    const data = Object.values(
        expenses.reduce<Record<string, { name: string; value: number }>>((acc, expense) => {
            const key = expense.category

            if (!acc[key]) {
                acc[key] = {
                    name: key,
                    value: 0
                }
            }

            acc[key].value += Number(expense.amount)
            return acc
        }, {})
    )

    if (data.length === 0) {
        return (
            <div className={styles.chartEmptyWrapper}>
                <p className={styles.empty}>No category data available for the selected filters.</p>
            </div>
        )
    }

    return (
        <div className={styles.chartWrapper}>
            <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                        innerRadius={55}
                        paddingAngle={3}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={entry.name}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                    <Tooltip
                        formatter={(value, _name, props) => {
                            const numericValue = Number(value ?? 0)
                            const categoryName =
                                props && "payload" in props && props.payload?.name
                                    ? String(props.payload.name)
                                    : "Category"

                            return [formatCurrency(numericValue), categoryName]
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
                </PieChart>
            </ResponsiveContainer>

            <div className={styles.chartLegend}>
                {data.map((entry, index) => (
                    <div key={entry.name} className={styles.chartLegendItem}>
            <span
                className={styles.chartLegendDot}
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
                        <span className={styles.chartLegendText}>
              {entry.name} — {formatCurrency(entry.value)}
            </span>
                    </div>
                ))}
            </div>
        </div>
    )
}