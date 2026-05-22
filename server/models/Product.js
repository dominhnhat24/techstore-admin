const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Product = sequelize.define("Product", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },

  image: {
    type: DataTypes.STRING
  },

  brand: {
    type: DataTypes.STRING
  },

  price: {
    type: DataTypes.STRING
  },

  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  timestamps: true
})

module.exports = Product