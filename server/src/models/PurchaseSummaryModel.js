const { queryAll, queryGet, queryRun } = require("../../initdb");

class PurchaseSummary {
    // Fetch purchase summary by specific date (YYYY-MM-DD)
    static async getPurchaseSummaryByDate(date) {
        const sql = "SELECT * FROM purchaseSummaries WHERE date = $1";
        const params = [date];
        try {
            const result = await queryGet(sql, params);
            return result;
        } catch (err) {
            console.error('Error fetching purchase summary by date:', err);
            throw err;
        }
    }

    // Fetch purchase summaries by month (YYYY-MM)
    static async getPurchaseSummariesByMonth(date) {
        const sql = `
            SELECT * 
            FROM purchaseSummaries 
            WHERE TO_CHAR(date, 'YYYY-MM') = $1
        `;
        try {
            const result = await queryAll(sql, [date]);
            return result;
        } catch (err) {
            console.error('Error fetching purchase summaries by month:', err);
            throw err;
        }
    }

    static async upsertPurchaseSummary(totalQuantity, totalRevenue) {
        const currentDate = new Date().toISOString().split('T')[0]; // Get today's date in 'YYYY-MM-DD' format
        const checkSql = `
            SELECT * FROM purchaseSummaries WHERE date = $1;
        `;
        const checkParams = [currentDate];
        try {
            const existingSummary = await queryGet(checkSql, checkParams);
            if (existingSummary) {
                // If summary exists, update it
                const updateSql = `
                    UPDATE purchaseSummaries 
                    SET totalQuantity = totalQuantity + $1, totalRevenue = totalRevenue + $2 
                    WHERE date = $3
                `;
                const updateParams = [totalQuantity, totalRevenue, currentDate];
                await queryRun(updateSql, updateParams);
                return { message: 'Purchase summary updated successfully' };
            } else {
                // If no summary exists, insert a new one
                const insertSql = `
                    INSERT INTO purchaseSummaries (totalQuantity, totalRevenue, date)
                    VALUES ($1, $2, $3)
                `;
                const insertParams = [totalQuantity, totalRevenue, currentDate];
                await queryRun(insertSql, insertParams);
                return { message: 'Purchase summary created successfully' };
            }
        } catch (err) {
            console.error('Error in upsertPurchaseSummary:', err);
            throw err;
        }
    }
}
module.exports = PurchaseSummary;
