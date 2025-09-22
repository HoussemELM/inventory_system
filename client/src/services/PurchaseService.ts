import { ProductModel } from "../models/ProductModel";
import { PurchaseModel } from "../models/PurchaseModel";
import { baseUrl } from "../utils/constants";

export default class PurchaseService {
    // Fetch all purchases
    static async getAllPurchases(): Promise<PurchaseModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases`, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch purchases: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid data format");

            return data.map((purchase: any) => ({
                id: purchase.id,
                totalPrice: Number(purchase.totalprice),
                purchaseDate: new Date(purchase.purchasedate),
                purchaseItems: purchase.purchaseitems as ProductModel[]
            })) as PurchaseModel[];
        } catch (err) {
            return [];
        }
    }

    // Fetch purchases by a specific date
    static async getPurchaseByDate(date: string): Promise<PurchaseModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch purchases for the date: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid data format");

            return data.map((purchase: any) => ({
                id: purchase.id,
                totalPrice: Number(purchase.totalprice),
                purchaseDate: new Date(purchase.purchasedate),
                purchaseItems: purchase.products as ProductModel[]
            })) as PurchaseModel[];
        } catch (error) {
            return [];
        }
    }

    // Fetch purchases by month
    static async getPurchaseByMonth(date: string): Promise<PurchaseModel[]> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases/month/${date}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch purchases for the month: ${res.status} ${res.statusText}`);

            const data = await res.json();
            if (!Array.isArray(data)) throw new Error("Invalid data format");

            return data.map((purchase: any) => ({
                id: purchase.id,
                totalPrice: Number(purchase.totalprice),
                purchaseDate: new Date(purchase.purchasedate),
                purchaseItems: purchase.purchaseitems as ProductModel[]
            })) as PurchaseModel[];
        } catch (error) {
            return [];
        }
    }

    // Add a new purchase
    static async addPurchase(purchase: PurchaseModel): Promise<any> {
        try {
            const res = await fetch(`${baseUrl}/dashboard/purchases/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    purchaseItems: purchase.purchaseItems.map(item => ({
                        productId: item.id,
                        unitPrice: item.price,
                        quantity: item.quantity
                    })),
                    totalPrice: purchase.totalPrice
                })
            });

            if (!res.ok) throw new Error(`Failed to create purchase: ${res.status} ${res.statusText}`);

            return await res.json();
        } catch (error) {
            return null;
        }
    }
}
