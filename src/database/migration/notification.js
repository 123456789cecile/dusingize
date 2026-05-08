import sequelize from "../../config/db.js";
import User from "../models/user.js";
export const createUserTable=async()=>{
    await sequelize.authenticate();
    await User.sync({alter:true,logging:false});
    console.log("DB TABLE notification created successfully")
}

