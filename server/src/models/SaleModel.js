const { queryAll, queryGet, queryRun, getClient } = require("../../initdb");

class Sale {
  // Fetch all sales with related items
  static async getAllSales() {
    const sql = `
    SELECT 
      s.id AS id,
      s.totalPrice,
      s.saleDate,
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'id', prod.id,
          'name', prod.name,
          'quantity', si.quantity,
          'price', si.unitPrice,
          'imageurl', prod.imageUrl,
          'codebar',prod.codebar,
          'categoryid',prod.categoryid
        )
      ) AS products
    FROM sales s
    JOIN saleItems si ON si.saleId = s.id
    JOIN products prod ON prod.id = si.productId
    GROUP BY s.id
    ORDER BY s.saleDate DESC;
    `;
    try {
      return await queryAll(sql);
    } catch (err) {
      console.error('Error fetching all sales:', err);
      throw err;
    }
  }

  // Fetch sales by a specific date (YYYY-MM-DD)
  static async getAllSalesByDate(date) {
    const sql = `
    SELECT 
      s.id AS id,
      s.totalPrice,
      s.saleDate,
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'id', prod.id,
          'name', prod.name,
          'quantity', si.quantity,
          'price', si.unitPrice,
          'imageurl', prod.imageUrl,
          'codebar',prod.codebar,
          'categoryid',prod.categoryid
        )
      ) AS products
    FROM sales s
    JOIN saleItems si ON si.saleId = s.id
    JOIN products prod ON prod.id = si.productId
    WHERE DATE(s.saleDate) = $1
    GROUP BY s.id
    ORDER BY s.saleDate DESC;
    `;
    try {
      return await queryAll(sql, [date]);
    } catch (err) {
      console.error('Error fetching sales by date:', err);
      throw err;
    }
  }

  // Fetch sales by month (YYYY-MM)
  static async getAllSalesByMonth(month) {
    const sql = `
    SELECT 
      s.id AS id,
      s.totalPrice,
      s.saleDate,
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'id', prod.id,
          'name', prod.name,
          'quantity', si.quantity,
          'price', si.unitPrice,
          'imageurl', prod.imageUrl,
          'codebar',prod.codebar,
          'categoryid',prod.categoryid
        )
      ) AS products
    FROM sales s
    JOIN saleItems si ON si.saleId = s.id
    JOIN products prod ON prod.id = si.productId
    WHERE TO_CHAR(s.saleDate, 'YYYY-MM') = $1
    GROUP BY s.id
    ORDER BY s.saleDate DESC;
    `;
    try {
      return await queryAll(sql, [month]);
    } catch (err) {
      console.error('Error fetching sales by month:', err);
      throw err;
    }
  }

  // Fetch sales by user ID
  static async getSalesByUserId(userId) {
    const sql = `
    SELECT 
      s.id AS id,
      s.totalPrice,
      s.saleDate,
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'id', prod.id,
          'name', prod.name,
          'quantity', si.quantity,
          'price', si.unitPrice,
          'imageurl', prod.imageUrl,
          'codebar',prod.codebar,
          'categoryid',prod.categoryid
        )
      ) AS products
    FROM sales s
    JOIN saleItems si ON si.saleId = s.id
    JOIN products prod ON prod.id = si.productId
    WHERE s.userId = $1
    GROUP BY s.id
    ORDER BY s.saleDate DESC;
    `;
    try {
      return await queryAll(sql, [userId]);
    } catch (err) {
      console.error('Error fetching sales by user ID:', err);
      throw err;
    }
  }

  // Fetch sale by ID
  static async getSaleById(saleId) {
    const sql = `
    SELECT 
      s.id AS id,
      s.totalPrice,
      s.saleDate,
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'id', prod.id,
          'name', prod.name,
          'quantity', si.quantity,
          'price', si.unitPrice,
          'imageurl', prod.imageUrl,
          'codebar',prod.codebar,
          'categoryid',prod.categoryid
        )
      ) AS products
    FROM sales s
    JOIN saleItems si ON si.saleId = s.id
    JOIN products prod ON prod.id = si.productId
    WHERE s.id = $1
    GROUP BY s.id;
    `;
    try {
      return await queryGet(sql, [saleId]);
    } catch (err) {
      console.error('Error fetching sale by ID:', err);
      throw err;
    }
  }

  static async createSale(saleData, saleItems) {
    const { totalPrice, userId } = saleData;
    const client = await getClient();

    try {
        await client.query('BEGIN');

        const saleSql = `
            INSERT INTO sales (totalPrice, userId)
            VALUES ($1, $2)
            RETURNING id;
        `;
        const saleResult = await client.query(saleSql, [totalPrice, userId]);
        const saleId = saleResult.rows[0].id;

        const saleItemsSql = `
            INSERT INTO saleItems (saleId, productId, quantity, unitPrice)
            VALUES ($1, $2, $3, $4);
        `;
        const updateProductQtySql = `
            UPDATE products
            SET quantity = quantity - $1
            WHERE id = $2;
        `;
        for (const item of saleItems) {
            const { productId, quantity, unitPrice } = item;
            await client.query(saleItemsSql, [saleId, productId, quantity, unitPrice]);

            await client.query(updateProductQtySql, [quantity, productId]);
        }

        await client.query('COMMIT');
        return saleId;
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Error creating sale:', error);
        throw error;
    } finally {
        client.release(); 
    }
}

  // Delete a sale by its ID
  static async deleteSale(saleId) {
    const sql = `DELETE FROM sales WHERE id = $1;`;
    try {
      return await queryRun(sql, [saleId]);
    } catch (err) {
      console.error('Error deleting sale:', err);
      throw err;
    }
  }
}

module.exports = Sale;
