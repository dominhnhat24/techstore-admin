const Product = require("../models/Product")

exports.getProducts = async(req, res) => {
  try {
    const products = await Product.findAll()
    res.json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getProductById = async(req, res) => {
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

exports.createProduct = async(req, res) => {
  try {
    const exists = await Product.findOne({
      where: {
        name: req.body.name
      }
    })

    if (exists) {
      return res.status(400).json({
        message: "Sản phẩm đã tồn tại"
      })
    }

    const product = await Product.create(req.body)
    res.status(201).json(product)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateProduct = async(req, res) => {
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

exports.deleteProduct = async(req, res) => {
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