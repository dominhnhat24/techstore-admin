const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Order = sequelize.define("Order", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  orderCode: {
    type: DataTypes.STRING,
    unique: true
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  customerEmail: {
    type: DataTypes.STRING,
    allowNull: false
  },
  customerPhone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  customerAddress: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  totalAmount: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("pending", "confirmed", "shipping", "delivered", "cancelled"),
    defaultValue: "pending"
  },
  items: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  items: {
    type: DataTypes.TEXT, // Đổi sang TEXT để đánh lừa SQL Server lưu dưới dạng Chuỗi
    defaultValue: '[]'    // Giá trị mặc định là chuỗi mảng rỗng
  }
}, {
  timestamps: true
})

module.exports = Order
