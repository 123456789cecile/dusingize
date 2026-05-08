import sequelize from "../config/db.js";
import createProductTable from "../database/migration/product.js";
import createUserTable  from "../database/migration/user.js";
import createOrdersTable from "../database/migration/orders.js";
import createShopTable from "../database/migration/shop.js";
import "../database/models/index.js";
const syncDatabase = async () => {
    try{
        console.log("database starting async ...");
        await sequelize.authenticate();
        console.log("Database connection established successfully");
        await createUserTable();
        await createProductTable();
        await createOrdersTable();
        await createShopTable();
        await sequelize.sync({logging:false});
        console.log("database synced successfully");
        process.exit(0);
    }catch(error){
        console.log("failed to sync database",error);
        process.exit(1);
    }
}
syncDatabase();
