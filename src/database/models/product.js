import { Model, DataTypes } from "sequelize";
import sequelize from "../../config/db.js"; // adjust path if needed

class Product extends Model {}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    Name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    size: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    type: {
  type: DataTypes.ENUM('gabo', 'abana'),
  allowNull: false,
  defaultValue: 'gabo' // cyangwa 'abana'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("available", "hold_in_stock", "unavailable"),
      allowNull: false,
      defaultValue: "available",
    },
    phone: {
      type: DataTypes.STRING, // better than NUMBER
      allowNull: false,
    },
    forShop:{
        type:DataTypes.UUID,
        allowNull:false
    }
  },
  {
    sequelize,
    modelName: 'Product',
    tableName: "product",
    timestamps: true,
  }
);

export default Product;