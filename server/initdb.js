const { Pool } = require("pg");

const pool = new Pool({
    user: "galata32_houcem",
    host: "localhost",
    database: "galata32_inventory",
    password: "=qO%rb~Nxi#X",
    port: 5432,
});

const queryAll = async (sql, params = []) => {
    try {
        const { rows } = await pool.query(sql, params);
        return rows;
    } catch (e) {
        console.error("Error executing queryAll:", e);
        throw e;
    }
};

const queryGet = async (sql, params = []) => {
    try {
        const { rows } = await pool.query(sql, params);
        return rows[0]; // Return the first row
    } catch (e) {
        console.error("Error executing queryGet:", e);
        throw e;
    }
};

const queryRun = async (sql, params = []) => {
    try {
        const result = await pool.query(sql, params);
        return result;
    } catch (e) {
        console.error("Error executing queryRun:", e);
        throw e;
    }
};
const getClient = async () => {
    try {
        const client = await pool.connect(); 
        return client; 
    } catch (e) {
        console.error("Error getting client:", e);
        throw e;
    }
};
const testDatabaseConnection = async () => {
    try {
        const client = await pool.connect();
        console.log("Database connected successfully");
        client.release();
    } catch (err) {
        console.error("Error connecting to the database:", err.stack);
    }
};
module.exports = { queryAll, queryGet, queryRun, getClient, testDatabaseConnection, pool };
