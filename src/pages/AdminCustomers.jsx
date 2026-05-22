import AdminSidebar from "../components/AdminSidebar"
import { useState, useEffect } from "react"
import toast, { Toaster } from "react-hot-toast"

const API_URL = "http://localhost:5000/api"

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  // Tải danh sách khách hàng từ Backend
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true)
        const response = await fetch(`${API_URL}/customers`)
        if (!response.ok) throw new Error("Không thể tải danh sách khách hàng")
        const data = await response.json()
        setCustomers(data)
      } catch (error) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCustomers()
  }, [])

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
        <div className="flex justify-between items-center mb-8">
          <div className="text-left">
            <h1 className={`text-2xl md:text-4xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>Danh sách khách hàng</h1>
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

        <div className={`rounded-3xl p-6 overflow-x-auto border bg-transparent transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          {loading ? (
            <p className="text-center py-8">Đang tải...</p>
          ) : (
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className={`border-b ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Tên thành viên</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Email</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Số điện thoại</th>
                  <th className={`text-left py-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Vai trò</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id} className={`border-b transition-colors ${darkMode ? "border-slate-800/60 hover:bg-white/5" : "border-slate-100 hover:bg-black/5"}`}>
                    <td className="py-4 font-semibold text-left">{c.name}</td>
                    <td className="py-4 text-left">{c.email}</td>
                    <td className="py-4 text-left">{c.phone}</td>
                    <td className="py-4 text-left">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        c.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>{c.role.toUpperCase()}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}