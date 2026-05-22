const express = require("express")
const cors = require("cors")
require("dotenv").config()

const productRoutes = require("./routes/productRoutes")
const authRoutes = require("./routes/authRoutes")
const orderRoutes = require("./routes/orderRoutes")
const customerRoutes = require("./routes/customerRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/products", productRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/customers", customerRoutes)

module.exports = app