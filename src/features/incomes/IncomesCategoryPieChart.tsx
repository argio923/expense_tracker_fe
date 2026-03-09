import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import type { IncomeResponse } from "@/types/income"
import styles from "@/features/incomes/IncomesPage.module.css"

type IncomesCategoryPieChartProps = {
    incomes: IncomeResponse[]
}

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#8b5cf6"]

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("it-IT", {
        style: "currency",
        currency: "EUR"
    }).format(amount)
}

export function IncomesCategoryPieChart({
                                            incomes
                                        }: IncomesCategoryPieChartProps) {
    const data = Object.values(
        incomes.reduce<Record<string, { name: string; value: number }>>((acc, income) => {
            const key = income.category

            if (!acc[key]) {
                acc[key] = {
                    name: key,
                    value: 0
                }
            }

            acc[key].value += Number(income.amount)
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
                            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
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