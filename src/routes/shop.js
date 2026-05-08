import express from "express";
import { getAllShops, singleShop, createShop, updateShop, deleteShop } from "../controllers/shop.js";
const shopRoutes=express.Router();
shopRoutes.get("/getAllshops",getAllShops);
shopRoutes.get("/SingleShop/:id",singleShop);
shopRoutes.post("/createshop",createShop);
shopRoutes.put("/updateShop/:id",updateShop);
shopRoutes.delete("/deleteShop/:id",deleteShop);

export default shopRoutes;

