const app = require("./app")
const sequelize = require("./config/database")
const Product = require("./models/Product")

// Đổi lại thành force: true để xóa bảng cũ và tạo lại bảng mới có đầy đủ cột
sequelize.sync({ force: true }) 
  .then(async () => {
    console.log("Database synced!");
    
    const sampleProducts = [];
    
    // Thêm category_id: 1 vào các sản phẩm
    for (let i = 1; i <= 10; i++) {
      sampleProducts.push({
        name: `iPhone 15 Pro Max Ultra v${i}`,
        brand: "Apple",
        price: 29990000, 
        stock: 15 + i,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?q=80&w=800",
        status: "active",
        category_id: 1 
      });
    }

    for (let i = 1; i <= 10; i++) {
      sampleProducts.push({
        name: `ASUS ROG Strix G16 Edition v${i}`,
        brand: "ASUS",
        price: 42500000,
        stock: i,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800",
        status: "active",
        category_id: 1
      });
    }

    for (let i = 1; i <= 10; i++) {
      sampleProducts.push({
        name: `Card màn hình NVIDIA RTX 4070 Ti v${i}`,
        brand: "NVIDIA",
        price: 24000000,
        stock: 8 + i,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=800",
        status: "active",
        category_id: 1
      });
    }

    await Product.bulkCreate(sampleProducts);
    console.log("Database seeded with 30 products successfully!");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port " + (process.env.PORT || 5000))
    })
  })
  .catch((err) => {
    console.error("Database connection error:", err)
  })