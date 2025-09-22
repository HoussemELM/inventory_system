import { SaleModel } from "../models/SaleModel";
import { baseUrl } from "../utils/constants";

export default class SaleService {
    static async getAllSales(): Promise<SaleModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });
            
            if (!res.ok) throw new Error(`Failed to fetch sales: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid response format for sales data");

            return data.map((sale: any) => ({
                id: sale.id,
                totalPrice: Number(sale.totalprice),
                saleDate: new Date(sale.saledate),
                saleItems: sale.products
            })) as SaleModel[];
        } catch (error) {
            console.error("Service Error (getAllSales):", error);
            return [];
        }
    }

    static async getAllSalesByDate(date: string): Promise<SaleModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch sales by date: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid response format for sales by date");

            return data.map((sale: any) => ({
                id: sale.id,
                totalPrice: Number(sale.totalprice),
                saleDate: new Date(sale.saledate),
                saleItems: sale.products
            })) as SaleModel[];
        } catch (error) {
            console.error("Service Error (getAllSalesByDate):", error);
            return [];
        }
    }

    static async getAllSalesByMonth(date: string): Promise<SaleModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales/month/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch sales by month: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid response format for sales by month");

            return data.map((sale: any) => ({
                id: sale.id,
                totalPrice: Number(sale.totalprice),
                saleDate: new Date(sale.saledate),
                saleItems: sale.products
            })) as SaleModel[];
        } catch (error) {
            console.error("Service Error (getAllSalesByMonth):", error);
            return [];
        }
    }

    static async addSale(sale: SaleModel): Promise<any> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/sales/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    saleItems: sale.saleItems.map(item => ({
                        productId: item.id,
                        unitPrice: item.price,
                        quantity: item.quantity
                    })),
                    totalPrice: Number(sale.totalPrice),
                    saleDate: sale.saleDate.toISOString() 
                })
            });

            if (!res.ok) throw new Error(`Failed to create sale: ${res.status} ${res.statusText}`);

            return await res.json();
        } catch (error) {
            console.error("Service Error (addSale):", error);
            return null;
        }
    }
    static async getSalesByUserId(id:number) : Promise<SaleModel[]>{
        try{
            const res = await fetch(`${baseUrl}/dashboard/sales/user/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch sales by month: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid response format for sales by month");

            const d= data.map((sale: any) => ({
                id: sale.id,
                totalPrice: Number(sale.totalprice),
                saleDate: new Date(sale.saledate),
                saleItems: sale.products
            })) as SaleModel[];
            console.log(d);
            return d;

        }catch(err){
            return [];
        }
    }
}
