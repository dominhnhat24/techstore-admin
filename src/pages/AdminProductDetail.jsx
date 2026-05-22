import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import AdminSidebar from "../components/AdminSidebar"
import toast, { Toaster } from "react-hot-toast"

const API_URL = "http://localhost:5000/api"

export default function AdminProductDetail() {
  const { id } = useParams() // Lấy ID sản phẩm từ URL (ví dụ: /admin/products/1)
  const navigate = useNavigate()
  
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  // Tự động đồng bộ trạng thái Dark Mode từ LocalStorage hoặc thuộc tính class của thẻ html nếu có
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark")
    setDarkMode(isDark)
  }, [])

  // Fetch thông tin chi tiết của 1 sản phẩm dựa vào ID từ Backend
  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_URL}/products/${id}`)
        if (!response.ok) throw new Error("Không tìm thấy sản phẩm hoặc server có lỗi")
        const data = await response.json()
        setProduct(data)
      } catch (error) {
        toast.error(error.message)
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchProductDetail()
  }, [id])

  return (
    <div className={`block min-h-screen w-full transition-colors duration-200 ${darkMode ? "bg-[#0f172a]" : "bg-[#f1f5f9]"}`}>
      <Toaster position="top-right" />
      
      {/* Sidebar bên trái */}
      <AdminSidebar id="admin-sidebar" />
      
      {/* Vùng nội dung chi tiết bên phải */}
      <div className={`w-full lg:pl-[260px] p-4 md:p-8 transition-colors duration-200 ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
        
        {/* Nút quay lại */}
        <div className="text-left mb-6">
          <button 
            onClick={() => navigate("/admin/products")} 
            className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition ${
              darkMode 
                ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700" 
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            ← Quay lại danh sách
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-lg font-medium animate-pulse">Đang tải chi tiết sản phẩm...</p>
          </div>
        ) : product ? (
          /* Khối hiển thị chi tiết sản phẩm */
          <div className={`rounded-3xl p-6 md:p-8 border text-left backdrop-blur-md transition-colors duration-200 ${
            darkMode ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              
              {/* Hình ảnh sản phẩm */}
              <div className="w-full flex justify-center">
                <img 
                  src={product.image} 
                  className={`w-full max-w-[450px] aspect-square object-cover rounded-2xl border ${
                    darkMode ? "border-slate-800" : "border-slate-100"
                  }`} 
                  alt={product.name} 
                  onError={(e) => e.target.src = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800"}
                />
              </div>

              {/* Thông tin chữ */}
              <div className="flex flex-col h-full justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-500 rounded-lg text-xs font-bold uppercase tracking-wider mb-3">
                    {product.brand || "Thương hiệu"}
                  </span>
                  
                  <h1 className={`text-2xl md:text-4xl font-bold mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}>
                    {product.name}
                  </h1>
                  
                  <div className="text-3xl font-extrabold text-red-500 mb-6">
                    {product.price}
                  </div>

                  <div className={`space-y-3 border-t border-b py-5 my-5 ${darkMode ? "border-slate-800" : "border-slate-100"}`}>
                    <p className="text-sm">
                      <span className={darkMode ? "text-slate-400" : "text-slate-500"}>Mã sản phẩm:</span>{" "}
                      <strong className="ml-1 font-mono">{product.id}</strong>
                    </p>
                    <p className="text-sm">
                      <span className={darkMode ? "text-slate-400" : "text-slate-500"}>Số lượng kho:</span>{" "}
                      <span className={`ml-1 font-semibold ${product.stock <= 10 ? "text-amber-500" : "text-green-500"}`}>
                        {product.stock} sản phẩm
                      </span>
                    </p>
                  </div>
                </div>

                {/* Mô tả chi tiết */}
                <div>
                  <h3 className={`font-bold text-lg mb-2 ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
                    Mô tả sản phẩm
                  </h3>
                  <p className={`text-base leading-relaxed whitespace-pre-line ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                    {product.description || "Chưa có nội dung mô tả chi tiết cho sản phẩm này."}
                  </p>
                </div>

              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-red-500 font-medium">Không tìm thấy thông tin sản phẩm này trong hệ thống.</p>
          </div>
        )}
      </div>
    </div>
  )
}