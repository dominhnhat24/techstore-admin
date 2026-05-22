const app = require("./app")
const sequelize = require("./config/database")
const Product = require("./models/Product")

sequelize.sync()
  .then(async () => {
    const count = await Product.count()
    
    if (count === 0) {
      await Product.create({
        name: "iPhone 15 Pro Max",
        brand: "Apple",
        price: "29.990.000đ",
        stock: 25,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800"
      })
      await Product.create({
        name: "ASUS ROG Strix G16",
        brand: "ASUS",
        price: "42.500.000đ",
        stock: 12,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800"
      })
      await Product.create({
        name: "RTX 4070 Ti",
        brand: "NVIDIA",
        price: "24.000.000đ",
        stock: 8,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=800"
      })
      console.log("Database seeded with initial products")
    }

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port " + (process.env.PORT || 5000))
    })
  })
  .catch((err) => {
    console.error("Database connection error:", err)
  })