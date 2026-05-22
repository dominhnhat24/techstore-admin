const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, 
  {
    host: process.env.DB_HOST,
    dialect: "mssql", // Bắt buộc phải là mssql để chạy với script SQL Server bạn vừa tạo
    dialectOptions: {
      options: {
        encrypt: true, 
        trustServerCertificate: true 
      }
    },
    logging: false
  }
);

module.exports = sequelize;