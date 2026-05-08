import express from "express";
import { createUsers, deleteUser, getAllUsers, singleUsers, updateUser, } from "../controllers/users.js";
import protect from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";
const userRoutes=express.Router();
userRoutes.get("/getAllUsers",protect,authorize("admin","seller"),getAllUsers);
userRoutes.get("/getSingleUser/:id",protect,authorize("admin","seller"),singleUsers);
userRoutes.post("/createUsers",protect,authorize("admin","seller"),createUsers);
userRoutes.put("/updateUser/:id",protect,authorize("admin"),updateUser);
userRoutes.delete("/deleteUser/:id",protect,authorize("admin"),deleteUser);

export default userRoutes;