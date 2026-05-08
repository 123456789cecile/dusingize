import sequelize from "../../config/db.js";
import Product from "../models/product.js";
 const createProductTable=async()=>{
    try{
    await sequelize.authenticate();
    await Product.sync({alter:true,logging:false});
    console.log("DB TABLE product created successfully");
}
catch (error){
console.log("failed to create product table",error);
}
}
export default createProductTable