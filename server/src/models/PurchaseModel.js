const { queryAll, queryGet, queryRun, getClient } = require("../../initdb");
class Purchase {
    static async getAllPurchases() {
        const sql = `
        SELECT 
            p.id AS id,
            p.totalPrice,
            p.purchaseDate,
            JSON_AGG(
                JSON_BUILD_OBJECT(
                    'id', prod.id,
                    'name', prod.name,
                    'quantity', pi.quantity,
                    'price', pi.unitPrice,
                    'codebar', prod.codebar,
                    'imageurl', prod.imageUrl,
                    'categoryid',prod.categoryid
                )
            ) AS products
        FROM purchase p
        JOIN purchaseItems pi ON pi.purchaseId = p.id
        JOIN products prod ON prod.id = pi.productId
        GROUP BY p.id;
        `;
        return await queryAll(sql);
    }

    // Fetch purchases by a specific date (e.g. "2024-09-13")
    static async getAllPurchasesByDate(date) {
        const sql = `
        SELECT 
            p.id AS id,
            p.totalPrice,
            p.purchaseDate,
            JSON_AGG(
                JSON_BUILD_OBJECT(
                    'id', prod.id,
                    'name', prod.name,
                    'quantity', pi.quantity,
                    'price', pi.unitPrice,
                    'codebar', prod.codebar,
                    'imageurl', prod.imageUrl,
                    'categoryid',prod.categoryid
                )
            ) AS products
        FROM purchase p
        JOIN purchaseItems pi ON pi.purchaseId = p.id
        JOIN products prod ON prod.id = pi.productId
        WHERE DATE(p.purchaseDate) = $1
        GROUP BY p.id;
        `;
        const data =  await queryAll(sql, [date]);
        console.log(data);
        return data;
    }

    // Fetch purchases by month (using YYYY-MM format, e.g. "2024-09")
    static async getAllPurchasesByMonth(month) {
        const sql = `
        SELECT 
            p.id AS id,
            p.totalPrice,
            p.purchaseDate,
            JSON_AGG(
                JSON_BUILD_OBJECT(
                    'id', prod.id,
                    'name', prod.name,
                    'quantity', pi.quantity,
                    'price', pi.unitPrice,
                    'codebar', prod.codebar,
                    'imageurl', prod.imageUrl,
                    'categoryid',prod.categoryid
                )
            ) AS products
        FROM purchase p
        JOIN purchaseItems pi ON pi.purchaseId = p.id
        JOIN products prod ON prod.id = pi.productId
        WHERE TO_CHAR(p.purchaseDate, 'YYYY-MM') = $1
        GROUP BY p.id;
        `;
        return await queryAll(sql, [month]);
    }

    static async getPurchaseById(purchaseId) {
        const sql = `
        SELECT 
            p.id AS id,
            p.totalPrice,
            p.purchaseDate,
            JSON_AGG(
                JSON_BUILD_OBJECT(
                    'id', prod.id,
                    'name', prod.name,
                    'quantity', pi.quantity,
                    'price', pi.unitPrice,
                    'codebar', prod.codebar,
                    'imageurl', prod.imageUrl,
                    'categoryid',prod.categoryid
                )
            ) AS products
        FROM purchase p
        JOIN purchaseItems pi ON pi.purchaseId = p.id
        JOIN products prod ON prod.id = pi.productId
        WHERE p.id = $1
        GROUP BY p.id;
        `;
        return await queryGet(sql, [purchaseId]);
    }

    static async createPurchase(totalPrice, purchaseItems) {
        const client = await getClient();
    
        try {
            await client.query('BEGIN'); 
    
            const purchaseSql = `
                INSERT INTO purchase (totalPrice)
                VALUES ($1)
                RETURNING id;
            `;
            const purchaseResult = await client.query(purchaseSql, [totalPrice]);
            const purchaseId = purchaseResult.rows[0].id;
    
            const purchaseItemsSql = `
                INSERT INTO purchaseItems (purchaseId, productId, quantity, unitPrice)
                VALUES ($1, $2, $3, $4);
            `;
            const updateProductQtySql = `
                UPDATE products
                SET quantity = COALESCE(quantity, 0) + $1
                WHERE id = $2;
            `;
            for (const item of purchaseItems) {
                const { productId, quantity, unitPrice } = item;
                await client.query(purchaseItemsSql, [purchaseId, productId, quantity, unitPrice]);
    
                await client.query(updateProductQtySql, [quantity, productId]);
            }
    
            await client.query('COMMIT'); 
            return purchaseId;
        } catch (error) {
            await client.query('ROLLBACK');
            console.error("Error creating purchase:", error);
            throw error;
        } finally {
            client.release();
        }
    }
    
    static async deletePurchase(purchaseId) {
        const sql = `DELETE FROM purchase WHERE id = $1;`;
        return await queryRun(sql, [purchaseId]);
    }
}
module.exports = Purchase;
