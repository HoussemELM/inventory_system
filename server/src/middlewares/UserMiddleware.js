const User = require("../models/UserModel");
const jwt = require('jsonwebtoken');
const dotenv = require("dotenv");
dotenv.config();
const secretKey = process.env.SECRET_KEY; 

const registerUserMiddleware = async (req, res, next) => {
    try {
        const { fullname, phone, password, role } = req.body;
        if (!fullname || !phone || !password || !role) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await User.getUserByPhone(phone);
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        }
        next();
    } catch (error) {
        console.error("Error in registerUserMiddleware:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const loginUserMiddleware = async (req, res, next) => {
    try {
        const { phone, password } = req.body;
        if (!phone || !password) {
            
            return res.status(400).json({ message: "Phone and password are required" });
        }
        const user = await User.getUserByPhone(phone);
        if (!user) {
            console.log("User not found")
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in loginUserMiddleware:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const deleteUserByIdMiddleware = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        next();
    } catch (error) {
        console.error("Error in deleteUserByIdMiddleware:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const verifyJwt = async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');
        const token = authHeader && authHeader.split(' ')[1];  // Bearer <token>

        if (!token) {
            return res.status(401).json({ message: "Access denied. No token provided." });
        }
        console.log("autherized");
        jwt.verify(token, secretKey, (err, decoded) => {
            if (err) {
                console.log('Token verification failed:', err.message);
                return res.status(401).json({ message: "Invalid token" });
            }
            req.user = decoded;
            next();
        });
    } catch (error) {
        console.error("Error in verifyJwt:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
const isHim = async (req, res, next) => {
    try {
        const {user} = req;
        const {id} = req.params;
        if(user.id != id){
          return  res.status(403).json({message:"Access denied"});
        }
        next();
    } catch (error) {
        console.error("Error in verifyJwt:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


const isAdmin = (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Access denied. User information is missing." });
        }
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }
        next();
    } catch (error) {
        console.error("Error in isAdmin middleware:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
module.exports = {
    registerUserMiddleware,
    loginUserMiddleware,
    deleteUserByIdMiddleware,
    verifyJwt,
    isAdmin,
    isHim
};
