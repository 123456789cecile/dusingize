import express from "express";
import { getAllOrders, singleOrders, createOrders, updateOrders, deleteOrders } from "../controllers/orders.js";
const ordersRoutes=express.Router();
ordersRoutes.get("/getAllorders",getAllOrders);
ordersRoutes.get("/SingleOrder/:id",singleOrders);
ordersRoutes.post("/createOrders",createOrders);
ordersRoutes.put("/updateOrders/:id",updateOrders);
ordersRoutes.delete("/deleteOrders/:id",deleteOrders);

export default ordersRoutes;