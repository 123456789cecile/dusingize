import { seedUser } from "../database/seed/user.js";
import { seedProduct } from "../database/seed/product.js";
import { seedOrders } from "../database/seed/orders.js";
import { seedShop } from "../database/seed/shop.js"
const runSeed = async() =>{
    try{
        console.log
        await seedUser();
        await seedProduct();
        await seedOrders();
        await seedShop();
        console.log("seed created successfully");
        process.exit(0);
    }
    catch(error){
        console.error("failed to seed user",error);
    }
};
runSeed();
