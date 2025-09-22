const { registerUser, loginUser, deleteUserById, getUserById, getAllUsersByRole } = require("../controllers/UserController");
const { registerUserMiddleware, loginUserMiddleware, verifyJwt, isAdmin, deleteUserByIdMiddleware, isHim } = require("../middlewares/UserMiddleware");
const userRouter = require("express").Router();
userRouter.post("/register",registerUserMiddleware,registerUser);
userRouter.post("/login",loginUserMiddleware,loginUser);
userRouter.get("/role/:role",verifyJwt,isAdmin,getAllUsersByRole);
userRouter.get("/info/:id",verifyJwt,isHim,getUserById)
userRouter.delete("/delete/:id",verifyJwt,isAdmin,deleteUserByIdMiddleware,deleteUserById);
module.exports = userRouter;