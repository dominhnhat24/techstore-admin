import AdminSidebar from "../components/AdminSidebar"
import { useState, useEffect } from "react"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts"

export default function AdminReports() {
  const [darkMode, setDarkMode] = useState(false)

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

  // Dữ liệu doanh thu dùng lại cấu trúc Recharts từ trang Sản phẩm của bạn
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
      <AdminSidebar id="admin-sidebar" />
      <div className={`w-full lg:pl-[260px] p-4 md:p-8 transition-colors duration-200 ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
          <div className="text-left">
            <h1 className={`text-2xl md:text-4xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>Báo cáo doanh thu</h1>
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

        <div className={`rounded-3xl p-6 mb-8 border bg-transparent text-left transition-colors duration-200 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          <div className="w-full h-[450px]">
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
      </div>
    </div>
  )
}