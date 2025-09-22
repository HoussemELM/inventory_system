const { queryAll, queryGet, queryRun } = require("../../initdb");

class Product {
    static async getAllProducts() {
        try {
            const query = "SELECT * FROM products";
            const result = await queryAll(query);
            return result;
        } catch (error) {
            console.error("Error fetching all products:", error);
            throw error;
        }
    }
    static async updateProduct(id,name,price,imageUrl,codebar,categoryId){
        try{
            const query = `UPDATE products SET name = $1, price = $2, imageUrl =
            $3, categoryId = $4, codebar = $5 WHERE id = $6 RETURNING *`
            const result = await queryRun(query,[name,price,imageUrl,categoryId,codebar,id])
            return result;
            }catch(error){
                console.error("Error updating product:", error);
                throw error;
                }
    }

    static async getAllProductsByCategory(category) {
        try {
            const query = "SELECT * FROM products WHERE category = $1";
            const result = await queryAll(query, [category]);
            return result;
        } catch (error) {
            console.error("Error fetching products by category:", error);
            throw error;
        }
    }

    static async createProduct(name, price, imageUrl, codebar,categoryId) {
        try {
            const sql = "INSERT INTO products (name, price, imageUrl,codebar ,categoryId) VALUES ($1, $2, $3, $4,$5) RETURNING *";
            const result = await queryRun(sql, [name, price, imageUrl, codebar,categoryId]);
            return result;
        } catch (error) {
            console.error("Error creating product:", error);
            throw error;
        }
    }
    

    static async getProductById(id) {
        try {
            const sql = "SELECT * FROM products WHERE id = $1";
            const result = await queryGet(sql, [id]);
            return result;
        } catch (error) {
            console.error("Error fetching product by ID:", error);
            throw error;
        }
    }

    static async deleteProductById(id) {
        try {
            const query = "DELETE FROM products WHERE id = $1 RETURNING *";
            const result = await queryRun(query, [id]);
            return result;
        } catch (error) {
            console.error("Error deleting product:", error);
            throw error;
        }
    }
}

module.exports = Product;
