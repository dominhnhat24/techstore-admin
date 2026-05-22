const Product = require("../models/Product")

// Lấy danh sách sản phẩm (Đã bổ sung sắp xếp ID giảm dần để sản phẩm mới luôn lên đầu)
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [["id", "DESC"]] 
    })
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Lấy chi tiết một sản phẩm theo ID (Chuẩn cấu hình phục vụ trang chi tiết Front-end)
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id)
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tìm thấy" })
    }
    res.json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Thêm sản phẩm mới và kiểm tra trùng tên
exports.createProduct = async (req, res) => {
  try {
    const exists = await Product.findOne({
      where: { name: req.body.name }
    })

    if (exists) {
      return res.status(400).json({ message: "Sản phẩm đã tồn tại" })
    }

    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Cập nhật thông tin sản phẩm
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id)
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tìm thấy" })
    }

    if (req.body.name && req.body.name !== product.name) {
      const exists = await Product.findOne({
        where: { name: req.body.name }
      })
      if (exists) {
        return res.status(400).json({ message: "Tên sản phẩm đã tồn tại" })
      }
    }

    await product.update(req.body)
    res.json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Xóa sản phẩm khỏi hệ thống
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id)
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tìm thấy" })
    }

    await product.destroy()
    res.json({ message: "Xóa sản phẩm thành công" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}