import { SaleSummaryModel } from "../models/SaleSummaryModel";
import { baseUrl } from "../utils/constants";

export default class SaleSummaryService {
    static async getSaleSummaryByDate(date: string): Promise<SaleSummaryModel | null> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales/summary/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            // Check if the response is successful
            if (!res.ok) {
                throw new Error(`Error: ${res.status} ${res.statusText}`);
            }

            const data = await res.json();

            if (!data) {
                throw new Error("No data received from server.");
            }

            return {
                id: data.id,
                totalquantity: data.totalquantity,
                totalrevenue: Number(data.totalrevenue),
                date: new Date(data.date)
            } as SaleSummaryModel;

        } catch (error) {
            return null;
        }
    }

    static async getAllSaleSummariesByMonth(date: string): Promise<SaleSummaryModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales/summary/month/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            // Check if the response is successful
            if (!res.ok) {
                throw new Error(`Error: ${res.status} ${res.statusText}`);
            }

            const data = await res.json();

            if (!data || !Array.isArray(data)) {
                throw new Error("Invalid data format received.");
            }

            return data.map((summary: any) => ({
                id: summary.id,
                totalquantity: summary.totalquantity,
                totalrevenue: Number(summary.totalrevenue),
                date: new Date(summary.date)
            })) as SaleSummaryModel[];

        } catch (error) {
            console.error("Service Error (getAllSaleSummariesByMonth):", error);
            return [];
        }
    }
}
