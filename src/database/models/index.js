import sequelize from "../../config/db.js";
import Shop from "./shop.js";

const db={
    sequelize,
    Shop
};
export default db;