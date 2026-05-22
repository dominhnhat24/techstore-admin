const User = require("../models/User")
const bcrypt = require("bcryptjs")

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body

    const user = await User.findOne({ where: { username } })
    if (!user) {
      return res.status(401).json({ message: "Sai tên đăng nhập hoặc mật khẩu" })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Sai tên đăng nhập hoặc mật khẩu" })
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body

    const existingUser = await User.findOne({
      where: { username }
    })
    if (existingUser) {
      return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" })
    }

    const user = await User.create({
      username,
      email,
      password,
      role: "admin"
    })

    res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
