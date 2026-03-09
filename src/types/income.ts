export type IncomeCategory =
    | "SALARY"
    | "BENEFIT"
    | "REIMBURSEMENT"
    | "OTHERS"

export type IncomeResponse = {
    id: string
    userId: string
    amount: number
    category: IncomeCategory
    description: string
    incomeDate: string
}

export type RegisterIncomeRequest = {
    amount: number
    category: IncomeCategory
    description: string
    incomeDate: string
}

export type UpdateIncomeRequest = {
    id: string
    amount: number
    category: IncomeCategory
    description: string
    incomeDate: string
}

export const incomeCategories: IncomeCategory[] = [
    "SALARY",
    "BENEFIT",
    "REIMBURSEMENT",
    "OTHERS"
]