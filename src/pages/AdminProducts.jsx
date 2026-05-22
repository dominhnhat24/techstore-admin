import AdminSidebar from "../components/AdminSidebar"
import { useState, useEffect } from "react"
import toast, { Toaster } from "react-hot-toast"
import { useNavigate } from "react-router-dom" // ĐÃ THÊM: Import useNavigate để chuyển trang
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

const API_URL = "http://localhost:5000/api"

export default function AdminProducts() {
  const navigate = useNavigate() // ĐÃ THÊM: Khởi tạo hook điều hướng
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [openModal, setOpenModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [darkMode, setDarkMode] = useState(false)

  // FIX LỖI: Bổ sung đầy đủ các trường dữ liệu để tránh lỗi Controlled/Uncontrolled component
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    brand: "Điện thoại",
    image: "",
    description: ""
  })

  // Fetch dữ liệu sản phẩm từ server
  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/products`)
      if (!response.ok) throw new Error("Không thể tải dữ liệu")
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      toast.error(error.message)
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // ĐỒNG BỘ DARK MODE TOÀN CỤC HTML/BODY & LƯU VÀO LOCALSTORAGE
  useEffect(() => {
    // Khi vừa load trang, kiểm tra xem trước đó người dùng có bật Dark Mode không
    const savedDarkMode = localStorage.getItem("admin-dark-mode") === "true"
    setDarkMode(savedDarkMode)
  }, [])

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.style.backgroundColor = "#0f172a";
    } else {
      root.classList.remove('dark');
      document.body.style.backgroundColor = "#f1f5f9";
    }
    // Lưu trạng thái hiện tại vào localStorage để trang chi tiết đọc được
    localStorage.setItem("admin-dark-mode", darkMode)
  }, [darkMode])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const imageUrl = URL.createObjectURL(file)
    setFormData({
      ...formData,
      image: imageUrl
    })
  }

  const handleOpenAddModal = () => {
    setEditingProduct(null)
    setFormData({
      name: "",
      price: "",
      stock: "",
      brand: "Điện thoại",
      image: "",
      description: ""
    })
    setOpenModal(true)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price ? product.price.replace('đ', '') : "", // Bỏ chữ đ nếu có để dễ sửa
      stock: product.stock,
      brand: product.brand || "Điện thoại",
      image: product.image || "",
      description: product.description || ""
    })
    setOpenModal(true)
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa sản phẩm?")
    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE"
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || "Không thể xóa sản phẩm")
      }

      setProducts(products.filter(p => p.id !== id))
      toast.success("Xóa sản phẩm thành công")

      const newTotalPages = Math.ceil((products.length - 1) / 5)
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages)
      }
    } catch (error) {
      toast.error(error.message)
      console.error(error)
    }
  }

  const handleSaveProduct = async () => {
    if (!formData.name || !formData.price || !formData.stock) {
      toast.error("Vui lòng nhập đầy đủ thông tin")
      return
    }

    try {
      const payload = {
        name: formData.name,
        price: String(formData.price).endsWith("đ") ? formData.price : `${formData.price}đ`,
        stock: Number(formData.stock),
        brand: formData.brand,
        description: formData.description,
        image: formData.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800"
      }

      if (editingProduct) {
        const response = await fetch(`${API_URL}/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.message || "Không thể cập nhật sản phẩm")
        }

        const updatedProduct = await response.json()
        setProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p))
        toast.success("Cập nhật sản phẩm thành công")
      } else {
        const response = await fetch(`${API_URL}/products`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })

        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.message || "Không thể thêm sản phẩm")
        }

        const newProduct = await response.json()
        setProducts([newProduct, ...products])
        toast.success("Thêm sản phẩm thành công")
        setCurrentPage(1)
      }

      setEditingProduct(null)
      setOpenModal(false)
    } catch (error) {
      toast.error(error.message)
      console.error(error)
    }
  }

  const getStockStatus = (stock) => {
    if (stock === 0) {
      return { text: "Hết hàng", className: "bg-red-500/10 text-red-500 border border-red-500/20" }
    }
    if (stock <= 10) {
      return { text: "Sắp hết", className: "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" }
    }
    return { text: "Còn hàng", className: "bg-green-500/10 text-green-500 border border-green-500/20" }
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  const revenueData = [
    { month: "T1", revenue: 120 },
    { month: "T2", revenue: 210 },
    { month: "T3", revenue: 180 },
    { month: "T4", revenue: 320 },
    { month: "T5", revenue: 280 },
    { month: "T6", revenue: 450 }
  ]

  return (
    <div className={`block min-h-screen w-full transition-colors duration-200 ${darkMode ? "bg-[#0f172a]" : "bg-[#f1f5f9]"}`}>
      <Toaster position="top-right" />
      
      <AdminSidebar id="admin-sidebar" />    

      <div className={`w-full lg:pl-[260px] p-4 md:p-8 transition-colors duration-200 ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div className="text-left">
            <h1 className={`text-2xl md:text-4xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>
              Quản lý sản phẩm
            </h1>
            <p className={`${darkMode ? "text-slate-400" : "text-slate-500"} mt-2`}>
              Quản lý toàn bộ sản phẩm hệ thống
            </p>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`mt-4 px-5 py-3 rounded-2xl text-sm font-medium border transition ${
                darkMode 
                  ? "bg-white/10 text-white border-white/20 hover:bg-white/20" 
                  : "bg-slate-950 text-white border-slate-900/10 hover:bg-slate-800"
              }`}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
          <button
            onClick={handleOpenAddModal}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-4 rounded-2xl font-semibold shadow-lg self-start md:self-auto"
          >
            Thêm sản phẩm
          </button>
        </div>

        {/* Thống kê rút gọn */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {["Tổng sản phẩm", "Đơn hàng", "Doanh thu", "Khách hàng"].map((item, idx) => {
            const vals = [products.length, "532", "850M", "3,200"];
            return (
              <div 
                key={idx} 
                className={`p-6 rounded-3xl border bg-transparent text-left transition-colors duration-200 ${
                  darkMode ? "border-slate-800" : "border-slate-200"
                }`}
              >
                <p className={darkMode ? "text-slate-400" : "text-slate-500"}>{item}</p>
                <h2 className={`text-4xl font-bold mt-3 ${darkMode ? "text-white" : "text-slate-800"}`}>{vals[idx]}</h2>
              </div>
            )
          })}
        </div>

        {/* Thống kê doanh thu (Chart) */}
        <div className={`rounded-3xl p-6 mb-8 border bg-transparent text-left transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          <div className="mb-6">
            <h2 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>
              Thống kê doanh thu
            </h2>
            <p className={`${darkMode ? "text-slate-400" : "text-slate-500"} mt-1`}>
              Doanh thu 6 tháng gần nhất
            </p>
          </div>
          <div className="w-full h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#1e293b" : "#e2e8f0"} />
                <XAxis dataKey="month" stroke={darkMode ? "#94a3b8" : "#64748b"} />
                <YAxis stroke={darkMode ? "#94a3b8" : "#64748b"} />
                <Tooltip 
                  contentStyle={darkMode ? { backgroundColor: "#0f172a", borderColor: "#334155", color: "#fff" } : undefined}
                />
                <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={4} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Thanh Tìm Kiếm */}
        <div className={`rounded-3xl p-5 mb-6 border bg-transparent transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm theo tên..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full border rounded-2xl px-5 py-4 outline-none focus:border-blue-500 bg-transparent transition-colors duration-200 ${
              darkMode ? "border-slate-700 text-white placeholder-slate-500" : "border-slate-300 placeholder-slate-400"
            }`}
          />
        </div>

        {/* Bảng danh sách */}
        <div className={`rounded-3xl p-6 overflow-x-auto border bg-transparent transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          {loading ? (
            <p className="text-center py-8">Đang tải dữ liệu...</p>
          ) : (
            <>
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className={`border-b ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
                    <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Sản phẩm</th>
                    <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Giá</th>
                    <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Tồn kho</th>
                    <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Trạng thái</th>
                    <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-8">Không có sản phẩm nào</td>
                    </tr>
                  ) : (
                    paginatedProducts.map((product) => (
                      <tr key={product.id} className={`border-b transition-colors ${darkMode ? "border-slate-800/60 hover:bg-white/5" : "border-slate-100 hover:bg-black/5"}`}>
                        <td className="py-5">
                          <div 
                            onClick={() => navigate(`/admin/products/${product.id}`)}
                            className="flex items-center gap-4 text-left cursor-pointer group"
                          >
                            <img 
                              src={product.image} 
                              className="w-20 h-20 rounded-2xl object-cover group-hover:opacity-80 transition-opacity" 
                              alt={product.name} 
                              onError={(e) => e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800"} 
                            />
                            <div>
                              <h3 className={`font-semibold text-lg group-hover:text-blue-500 transition-colors ${darkMode ? "text-white" : "text-slate-800"}`}>
                                {product.name}
                              </h3>
                              <p className={darkMode ? "text-slate-400" : "text-slate-500"}>{product.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className={`font-semibold text-left ${darkMode ? "text-white" : "text-slate-800"}`}>{product.price}</td>
                        <td className={`text-left ${darkMode ? "text-slate-300" : "text-slate-600"}`}>{product.stock}</td>
                        <td className="text-left">
                          <span className={`inline-flex items-center justify-center px-4 h-10 rounded-full text-sm font-medium whitespace-nowrap ${getStockStatus(product.stock).className}`}>
                            {getStockStatus(product.stock).text}
                          </span>
                        </td>
                        <td className="text-left">
                          <div className="flex gap-3">
                            <button
                              onClick={() => handleEdit(product)}
                              className={`px-4 py-2 rounded-xl font-medium transition ${
                                darkMode ? "bg-blue-500/10 text-blue-400 hover:bg-blue-500/20" : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                              }`}
                            >
                              Sửa
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className={`px-4 py-2 rounded-xl font-medium transition ${
                                darkMode ? "bg-red-500/10 text-red-400 hover:bg-red-500/20" : "bg-red-100 text-red-600 hover:bg-red-200"
                              }`}
                            >
                              Xóa
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {/* Phân trang */}
              <div className={`flex items-center justify-between mt-6 border-t pt-6 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
                <p className={darkMode ? "text-slate-400" : "text-slate-500"}>
                  Trang {currentPage} / {totalPages || 1}
                </p>
                <div className="flex gap-3">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    className={`px-5 py-2 rounded-xl border disabled:opacity-50 transition ${
                      darkMode ? "border-slate-700 text-white hover:bg-white/5" : "border-slate-300 hover:bg-black/5"
                    }`}
                  >
                    Previous
                  </button>
                  <button
                    disabled={currentPage === totalPages || totalPages === 0}
                    onClick={() => setCurrentPage(currentPage + 1)}
                    className={`px-5 py-2 rounded-xl border disabled:opacity-50 transition ${
                      darkMode ? "border-slate-700 text-white hover:bg-white/5" : "border-slate-300 hover:bg-black/5"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className={`w-[95%] md:w-[700px] rounded-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto border backdrop-blur-md shadow-2xl text-left ${
            darkMode ? "bg-slate-900/90 border-slate-800 text-white" : "bg-white/95 border-slate-200 text-slate-800"
          }`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold">
                {editingProduct ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
              </h2>
              <button onClick={() => setOpenModal(false)} className="text-3xl text-slate-400 hover:text-slate-600">
                ×
              </button>
            </div>

            <div className="mb-5">
              <label className="text-sm font-medium">Hình ảnh sản phẩm</label>
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-5">
                {formData.image ? (
                  <img src={formData.image} className={`w-28 h-28 rounded-2xl object-cover border ${darkMode ? "border-slate-700" : "border-slate-200"}`} alt="Preview" />
                ) : (
                  <div className={`w-28 h-28 rounded-2xl border-2 border-dashed flex items-center justify-center text-slate-400 ${darkMode ? "border-slate-700" : "border-slate-300"}`}>
                    No Image
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className={`border rounded-xl p-3 text-sm w-full sm:w-auto bg-transparent ${darkMode ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-500"}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { label: "Tên sản phẩm", name: "name", type: "input", placeholder: "Nhập tên sản phẩm" },
                { label: "Giá bán", name: "price", type: "input", placeholder: "29.990.000" },
                { label: "Tồn kho", name: "stock", type: "number", placeholder: "20" }
              ].map((f) => (
                <div key={f.name}>
                  <label className="text-sm font-medium">{f.label}</label>
                  <input
                    name={f.name}
                    type={f.type === "number" ? "number" : "text"}
                    value={formData[f.name] || ""}
                    onChange={handleChange}
                    className={`w-full mt-2 border rounded-xl p-4 outline-none focus:border-blue-500 bg-transparent ${darkMode ? "border-slate-700 text-white" : "border-slate-200"}`}
                    placeholder={f.placeholder}
                  />
                </div>
              ))}

              <div>
                <label className="text-sm font-medium">Danh mục / Thương hiệu</label>
                <select
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className={`w-full mt-2 border rounded-xl p-4 outline-none focus:border-blue-500 bg-transparent ${
                    darkMode ? "border-slate-700 text-white" : "border-slate-200 text-slate-800"
                  }`}
                  style={darkMode ? {backgroundColor: '#1e293b'} : {}}
                >
                  <option value="Điện thoại">Điện thoại</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Gaming Gear">Gaming Gear</option>
                  <option value="Apple">Apple</option>
                  <option value="ASUS">ASUS</option>
                  <option value="NVIDIA">NVIDIA</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="text-sm font-medium">Mô tả</label>
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                rows="5"
                className={`w-full mt-2 border rounded-xl p-4 outline-none focus:border-blue-500 bg-transparent ${darkMode ? "border-slate-700 text-white" : "border-slate-200"}`}
                placeholder="Mô tả sản phẩm..."
              />
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setOpenModal(false)}
                className={`px-6 py-3 rounded-2xl border transition ${darkMode ? "border-slate-700 text-slate-300 hover:bg-white/5" : "border-slate-300 hover:bg-black/5"}`}
              >
                Hủy
              </button>
              <button
                onClick={handleSaveProduct}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl transition"
              >
                Lưu sản phẩm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}