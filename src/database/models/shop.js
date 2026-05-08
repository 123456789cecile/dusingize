import { Model, DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

class Shop extends Model {}

Shop.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    contact: {
  type: DataTypes.STRING, // best for phone numbers
  allowNull: true,
},
    owner: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    location:{
        type: DataTypes.STRING,
        allowNull: false
    },
    },
  {
    sequelize,
    modelName: 'Shop',
    tableName: "shop",
    timestamps: true,
  },
);

export default Shop;