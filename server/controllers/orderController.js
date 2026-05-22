const Order = require("../models/Order")
const Customer = require("../models/Customer")

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({ order: [["createdAt", "DESC"]] })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, customerAddress, totalAmount, items } = req.body
    
    const orderCode = "ORD-" + Date.now()
    
    const order = await Order.create({
      orderCode,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      totalAmount,
      items,
      status: "pending"
    })

    let customer = await Customer.findOne({ where: { email: customerEmail } })
    if (!customer) {
      customer = await Customer.create({
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        address: customerAddress,
        totalOrders: 1,
        totalSpent: totalAmount
      })
    } else {
      await customer.update({
        totalOrders: customer.totalOrders + 1,
        totalSpent: parseFloat(customer.totalSpent) + parseFloat(totalAmount)
      })
    }

    res.status(201).json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id)
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tìm thấy" })
    }

    await order.update(req.body)
    res.json(order)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id)
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tìm thấy" })
    }

    await order.destroy()
    res.json({ message: "Xóa đơn hàng thành công" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
