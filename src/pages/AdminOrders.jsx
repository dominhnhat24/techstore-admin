import AdminSidebar from "../components/AdminSidebar"
import { useState, useEffect } from "react"
import toast, { Toaster } from "react-hot-toast"

const API_URL = "http://localhost:5000/api"

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  // Tải danh sách đơn hàng từ Backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_URL}/orders`)
        if (!response.ok) throw new Error("Không thể tải danh sách đơn hàng")
        const data = await response.json()
        setOrders(data)
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  // Đồng bộ Dark Mode giống AdminProducts
  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      document.body.style.backgroundColor = "#0f172a"
    } else {
      root.classList.remove('dark')
      document.body.style.backgroundColor = "#f1f5f9"
    }
  }, [darkMode])

  return (
    <div className={`block min-h-screen w-full transition-colors duration-200 ${darkMode ? "bg-[#0f172a]" : "bg-[#f1f5f9]"}`}>
      <Toaster position="top-right" />
      <AdminSidebar id="admin-sidebar" />
      
      <div className={`w-full lg:pl-[260px] p-4 md:p-8 transition-colors duration-200 ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div className="text-left">
            <h1 className={`text-2xl md:text-4xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>
              Quản lý đơn hàng
            </h1>
            <p className={`${darkMode ? "text-slate-400" : "text-slate-500"} mt-2`}>
              Xem và xử lý trạng thái đơn hàng hệ thống
            </p>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`mt-4 px-5 py-3 rounded-2xl text-sm font-medium border transition ${
                darkMode ? "bg-white/10 text-white border-white/20 hover:bg-white/20" : "bg-slate-950 text-white border-slate-900/10 hover:bg-slate-800"
              }`}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </div>

        {/* Danh sách đơn hàng */}
        <div className={`rounded-3xl p-6 overflow-x-auto border bg-transparent transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          {loading ? (
            <p className="text-center py-8">Đang tải danh sách đơn hàng...</p>
          ) : (
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className={`border-b ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Mã Đơn</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Khách hàng</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Số điện thoại</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Địa chỉ</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Tổng tiền</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-8">Không có đơn hàng nào</td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className={`border-b transition-colors ${darkMode ? "border-slate-800/60 hover:bg-white/5" : "border-slate-100 hover:bg-black/5"}`}>
                      <td className="py-5 font-mono text-blue-500 font-medium text-left">{order.orderCode}</td>
                      <td className="py-5 font-semibold text-left">{order.customerName}</td>
                      <td className="py-5 text-left">{order.customerPhone}</td>
                      <td className="py-5 text-left max-w-xs truncate">{order.customerAddress}</td>
                      <td className="py-5 font-bold text-left text-green-600">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.totalAmount)}
                      </td>
                      <td className="py-5 text-left">
                        <span className={`inline-flex items-center justify-center px-4 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'delivered' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                          order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                          'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}>
                          {order.status === 'pending' ? 'Chờ xử lý' : order.status === 'delivered' ? 'Đã giao' : 'Đã hủy'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}