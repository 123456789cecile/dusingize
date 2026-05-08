import { Model, DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

class Orders extends Model {}

Orders.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    quantity: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("available", "hold_in_stock", "unavailable"),
      allowNull: false,
      defaultValue: "available",
    },
    price: {
      type: DataTypes.INTEGER, // better than NUMBER
      allowNull: false,
    },
    order_date:{
        type:DataTypes.DATE,
        allowNull:false
    },
  },
  {
    sequelize,
    modelName: 'Orders',
    tableName: "orders",
    timestamps: true,
  }
);

export default Orders;