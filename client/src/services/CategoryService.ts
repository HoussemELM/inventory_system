import { CategoryModel } from "../models/CategoryModel";
import { baseUrl } from "../utils/constants";

export default class CategoryService {
    // Create a new category
    static async createCategory(name: string): Promise<CategoryModel | null> {
        try {
            const res = await fetch(`${baseUrl}/category/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ name })
            });

            if (!res.ok) throw new Error(`Failed to create category: ${res.status} ${res.statusText}`);
            return await res.json() as CategoryModel;
        } catch (error) {
            return null;
        }
    }

    static async updateCategory(id: number, name: string): Promise<CategoryModel | null> {
        try {
            const res = await fetch(`${baseUrl}/category/update/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({ name })
            });

            if (!res.ok) throw new Error(`Failed to update category: ${res.status} ${res.statusText}`);
            return await res.json() as CategoryModel;
        } catch (error) {
            return null;
        }
    }

    // Get a single category by ID
    static async getCategoryById(id: number): Promise<CategoryModel | null> {
        try {
            const res = await fetch(`${baseUrl}/category/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch category: ${res.status} ${res.statusText}`);
            return await res.json() as CategoryModel;
        } catch (error) {
            return null;
        }
    }

    // Get all categories
    static async getAllCategories(): Promise<CategoryModel[]> {
        try {
            const res = await fetch(`${baseUrl}/category`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status} ${res.statusText}`);
            return await res.json() as CategoryModel[];
        } catch (error) {
            return [];
        }
    }

    // Delete a category by ID
    static async deleteCategoryById(id: number): Promise<boolean> {
        try {
            const res = await fetch(`${baseUrl}/category/delete/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            if (!res.ok) throw new Error(`Failed to delete category: ${res.status} ${res.statusText}`);
            const result = await res.json();
            return result.success; 
        } catch (error) {
            return false;
        }
    }
}
