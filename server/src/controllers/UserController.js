const { sign } = require("jsonwebtoken");
const User = require("../models/UserModel"); 
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
dotenv.config();
const registerUser = async (req, res) => {
    try {
        const { fullname, phone, password, role } = req.body;

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const data = await User.createUser({ fullname, phone, password: hashedPassword, role });

        return res.status(200).json({ message: "Registration successful" });
    } catch (error) {
        console.error(error);

        return res.status(500).json({ message: "Internal server error" });
    }
};
const loginUser = async (req, res) => {
    try {
        
        const {user} = req;
        const {  password } = req.body;
        const isMatch = await bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            console.log("Invalid password")
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = sign(
            { id: user.id, role: user.role, phone: user.phone },
            process.env.SECRET_KEY, 
        );
        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
const getAllUsersByRole = async (req,res)=>{
    try{
        const role = req.params.role;
        const users = await User.getAllUsersByRole(role);
        return res.status(200).json(users);
    }catch(e){
        console.error(e);
        return res.status(500).json({ message: "Internal server error" });
    }

}
const deleteUserById = async(req,res)=>{
    const {id} = req.params;
    try{
        await User.deleteUserById(id);
        return res.status(200).json({message: "User deleted successfully"});
        }catch(e){
            console.error(e);
            return res.status(500).json({ message: "Internal server error" });
            }
}
const getUserById = async(req,res)=>{
    const {id} = req.params;
    try{
        const user = await User.getUserById(id);
        return res.status(200).json(user);
        }catch(e){
            console.error(e);
            return res.status(500).json({ message: "Internal server error" });
            }
}
module.exports = {
    registerUser,
    loginUser,
    getAllUsersByRole,
    deleteUserById,
    getUserById
    
};




