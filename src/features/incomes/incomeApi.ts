import { http } from "@/api/http"
import type {
    IncomeResponse,
    RegisterIncomeRequest,
    UpdateIncomeRequest,
    IncomeCategory
} from "@/types/income"

type GetIncomesParams = {
    dateFrom?: string
    dateTo?: string
    category?: IncomeCategory
}

export const incomeApi = {
    getList: async (params?: GetIncomesParams) => {
        const res = await http.get<IncomeResponse[]>("/incomes", { params })
        return res.data
    },

    getById: async (id: string) => {
        const res = await http.get<IncomeResponse>(`/incomes/${id}`)
        return res.data
    },

    create: async (data: RegisterIncomeRequest) => {
        await http.post("/incomes", data)
    },

    update: async (data: UpdateIncomeRequest) => {
        await http.put("/incomes", data)
    }
}