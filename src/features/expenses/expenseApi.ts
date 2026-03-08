import { http } from "@/api/http"
import type { ExpenseResponse, RegisterExpenseRequest, ExpenseCategory } from "@/types/expense"

type GetExpensesParams = {
    dateFrom?: string
    dateTo?: string
    category?: ExpenseCategory
}

export const expenseApi = {
    getList: async (params?: GetExpensesParams) => {
        const res = await http.get<ExpenseResponse[]>("/expenses", { params })
        return res.data
    },

    getById: async (id: string) => {
        const res = await http.get<ExpenseResponse>(`/expenses/${id}`)
        return res.data
    },

    create: async (data: RegisterExpenseRequest) => {
        await http.post("/expenses", data)
    }
}