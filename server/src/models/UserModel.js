const { queryGet, queryAll, queryRun } = require('../../initdb');

class User {
    static async getUserByPhone(phone) {
        const query = "SELECT * FROM users WHERE phone = $1";
        const params = [phone];
        try {
            const result = await queryGet(query, params);
            return result; 
        } catch (error) {
            console.error("Error fetching user by phone:", error);
            throw new Error("Error fetching user by phone");
        }
    }
    static async getUserById(id){
        const query = "SELECT * FROM users WHERE id = $1";
        const params = [id];
        try {
            const result = await queryGet(query, params);
            return result;
            } catch (error) {
                console.error("Error fetching user by id:", error);
                throw new Error("Error fetching user by id");
                }
    }
    static async getAllUsers() {
        const query = "SELECT * FROM users";
        const params = [];
        try {
            const result = await queryAll(query, params);
            return result; 
        } catch (error) {
            console.error("Error fetching all users:", error);
            throw new Error("Error fetching all users");
        }
    }

    static async getAllUsersByRole(role) {
        const query = "SELECT * FROM users WHERE role = $1"; 
        const params = [role];
        try {
            const result = await queryAll(query, params);
            return result;
        } catch (error) {
            console.error("Error fetching users by role:", error);
            throw new Error("Error fetching users by role");
        }
    }

    static async createUser({ fullname, phone, password, role }) {
        if (!fullname || !phone || !password || !role) {
            throw new Error("All fields are required");
        }
        const query = `
            INSERT INTO users (fullname, phone, password, role) 
            VALUES ($1, $2, $3, $4) 
            RETURNING *`; 
        const params = [fullname, phone, password, role];
        try {
            const result = await queryRun(query, params);
            return result;
        } catch (error) {
            console.error("Error creating user:", error);
            throw new Error("Error creating user");
        }
    }

    static async deleteUserById(id) {
        const query = "DELETE FROM users WHERE id = $1";
        const params = [id];
        try {
            const result = await queryRun(query, params);
            return result;
        } catch (error) {
            console.error("Error deleting user:", error);
            throw new Error("Error deleting user");
        }
    }
}
module.exports = User;
