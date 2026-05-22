const Customer = require("../models/Customer")

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll({ order: [["createdAt", "DESC"]] })
    res.json(customers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id)
    if (!customer) {
      return res.status(404).json({ message: "Khách hàng không tìm thấy" })
    }
    res.json(customer)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id)
    if (!customer) {
      return res.status(404).json({ message: "Khách hàng không tìm thấy" })
    }

    await customer.update(req.body)
    res.json(customer)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
