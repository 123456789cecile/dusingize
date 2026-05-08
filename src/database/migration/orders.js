import sequelize from "../../config/db.js";
import Orders from "../models/orders.js";
 const createOrdersTable=async()=>{
    try{
    await sequelize.authenticate();
    await Orders.sync({alter:true,logging:false});
    console.log("DB TABLE orders created successfully");
}
catch (error){
console.log("failed to create order table",error);
}
}
export default createOrdersTable
