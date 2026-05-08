import express from "express";
import { getAllProduct, singleProduct, createProduct, updateProduct, deleteProduct } from "../controllers/product.js";
const productRoutes=express.Router();
productRoutes.get("/getAllProduct",getAllProduct);
productRoutes.get("/grtSingleProduct/:id",singleProduct);
productRoutes.post("/createProduct",createProduct);
productRoutes.put("/updateProduct/:id",updateProduct);
productRoutes.delete("/deleteProduct/:id",deleteProduct);

export default productRoutes;