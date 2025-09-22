const { queryAll, queryGet, queryRun } = require("../../initdb");

class SaleSummary {
  static async getSalesSummaryByDate(date) {
    const sql = "SELECT * FROM salesSummaries WHERE date = $1";
    const params = [date];
    try {
      const result = await queryGet(sql, params); // Await the result
      return result;
    } catch (err) {
      console.error('Error fetching sales summary by date:', err); // Use console.error for better logging
      throw err; // Ensure errors are propagated
    }
  }

  static async getSaleSummariesByMonth(date) {
    const sql = `
      SELECT * 
      FROM salesSummaries 
      WHERE TO_CHAR(date, 'YYYY-MM') = $1
    `;


    try {
      const result = await queryAll(sql, [date]);
      return result;
    } catch (err) {
      console.error('Error fetching sales summaries by month:', err); // Use console.error for better logging
      throw err; // Ensure errors are propagated
    }
  }

  static async upsertSaleSummary(totalQuantity, totalRevenue) {
    const currentDate = new Date().toISOString().split('T')[0]; // Get today's date in 'YYYY-MM-DD' format
    const checkSql = `
        SELECT * FROM salesSummaries WHERE date = $1;
    `;
    const checkParams = [currentDate];
    try {
        const existingSummary = await queryGet(checkSql, checkParams);
        if (existingSummary) {
            const updateSql = `
                UPDATE salesSummaries 
                SET totalQuantity = totalQuantity + $1, totalRevenue = totalRevenue + $2 
                WHERE date = $3
            `;
            const updateParams = [totalQuantity, totalRevenue, currentDate];
            await queryRun(updateSql, updateParams);
            return { message: 'Sales summary updated successfully' };
        } else {
            const insertSql = `
                INSERT INTO salesSummaries (totalQuantity, totalRevenue, date)
                VALUES ($1, $2, $3)
            `;
            const insertParams = [totalQuantity, totalRevenue, currentDate];
            await queryRun(insertSql, insertParams);
            return { message: 'Sales summary created successfully' };
        }
    } catch (err) {
        console.error('Error in upsertSaleSummary:', err);
        throw err;
    }
}

}

module.exports = SaleSummary;
