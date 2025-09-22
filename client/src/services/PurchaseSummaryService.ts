import { PurchaseSummaryModel } from "../models/PurchaseSummaryModel";
import { baseUrl } from "../utils/constants";

export default class PurchaseSummaryService {
    // Fetch purchase summary for a specific date
    static async getPurchaseSummaryByDate(date: string): Promise<PurchaseSummaryModel | null> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases/summary/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch purchase summary: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!data || typeof data !== 'object') throw new Error("Invalid response format");

            return {
                id: data.id,
                totalquantity: Number(data.totalquantity),
                totalrevenue: Number(data.totalrevenue),
                date: new Date(data.date)
            } as PurchaseSummaryModel;
        } catch (error) {
            return null;
        }
    }

    // Fetch all purchase summaries for a specific month (using date in format YYYY-MM)
    static async getAllPurchaseSummaryByMonth(date: string): Promise<PurchaseSummaryModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases/summary/month/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch purchase summaries by month: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid response format for monthly summaries");

            return data.map((summary: any) => ({
                id: summary.id,
                totalquantity: Number(summary.totalquantity),
                totalrevenue: Number(summary.totalrevenue),
                date: new Date(summary.date)
            })) as PurchaseSummaryModel[];
        } catch (error) {
            return [];
        }
    }
}
