import sequelize from "../../config/db.js";
import User from "../models/user.js";
 const createUserTable=async()=>{
    try{
    await sequelize.authenticate();
    await User.sync({alter:true,logging:false});
    console.log("DB TABLE user created successfully");
}
catch (error){
console.log("failed to create user table",error);
}
}
export default createUserTable