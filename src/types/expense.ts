export type ExpenseCategory =
    | "FOOD"
    | "TRANSPORT"
    | "ENTERTAINMENT"
    | "HEALTH"
    | "SHOPPING"
    | "UTILITIES"
    | "OTHER"

export type ExpenseResponse = {
    id: string
    userId: string
    amount: number
    category: ExpenseCategory
    description: string
    expenseDate: string
}

export type RegisterExpenseRequest = {
    amount: number
    category: ExpenseCategory
    description: string
    expenseDate: string
}

export type UpdateExpenseRequest = {
    id: string
    amount: number
    category: ExpenseCategory
    description: string
    expenseDate: string
}

export const expenseCategories: ExpenseCategory[] = [
    "FOOD",
    "TRANSPORT",
    "ENTERTAINMENT",
    "HEALTH",
    "SHOPPING",
    "UTILITIES",
    "OTHER"
]