import sequelize from "../../config/db.js";
import Shop from "../models/shop.js";
 const createShopTable=async()=>{
    try{
    await sequelize.authenticate();
    await Shop.sync({alter:true,logging:false});
    console.log("DB TABLE shop created successfully");
}
catch (error){
console.log("failed to create shop table",error);
}
}
export default createShopTable