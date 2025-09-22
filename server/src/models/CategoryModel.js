const { queryAll, queryGet, queryRun } = require("../../initdb");

class Category {
    static async getAllCategories() {
        try {
            const result = await queryAll("SELECT * FROM categories");
            return result;
        } catch (error) {
            console.error('Error fetching categories:', error);
            throw error;
        }
    }

    static async getCategoryById(id) {
        try {
            const result = await queryGet("SELECT * FROM categories WHERE id = $1", [id]);
            return result;
        } catch (error) {
            console.error('Error fetching category by ID:', error);
            throw error;
        }
    }

    static async createCategory(name) {
        try {
            const sql = "INSERT INTO categories (name) VALUES ($1) RETURNING *";
            const result = await queryRun(sql, [name]);
            console.log("Query result:", result);
            return result;
        } catch (error) {
            console.error('Error creating category:', error); 
            throw error;
        }
    }
    static async updateCategory(id, name) {
        try {
            const sql = "UPDATE categories SET name = $1 WHERE id = $2 RETURNING *";
            const result = await queryRun(sql, [name, id]); // Fixed argument order
            return result;
        } catch (error) {
            console.error('Error updating category:', error);
            throw error;
        }
    }
    static async deleteCategoryById(id) {
        try {
            const sql = "DELETE FROM categories WHERE id = $1 RETURNING *"; // Use RETURNING for deletion confirmation
            const result = await queryRun(sql, [id]);
            return result;
        } catch (error) {
            console.error('Error deleting category:', error);
            throw error;
        }
    }
}

module.exports = Category;
