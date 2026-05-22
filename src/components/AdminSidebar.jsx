import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Sun,
  Moon
} from "lucide-react"

export default function AdminSidebar({ id, className }) {
  const location = useLocation()
  const [darkMode, setDarkMode] = useState(false)

  // 1. Đồng bộ trạng thái Dark Mode từ localStorage khi load
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("admin-dark-mode") === "true"
    setDarkMode(savedDarkMode)
    if (savedDarkMode) document.documentElement.classList.add("dark")
  }, [])

  // 2. Xử lý chuyển đổi Dark Mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem("admin-dark-mode", newMode)
    
    if (newMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Sản phẩm", path: "/admin/products", icon: Package },
    { name: "Đơn hàng", path: "/admin/orders", icon: ShoppingCart },
    { name: "Khách hàng", path: "/admin/customers", icon: Users },
    { name: "Báo cáo", path: "/admin/analytics", icon: BarChart3 },
    { name: "Cài đặt", path: "/admin/settings", icon: Settings },
  ]

  return (
    <div 
      id={id}
      className={`w-[260px] h-screen fixed left-0 top-0 transition-all duration-200 z-40
        transform -translate-x-full lg:translate-x-0
        bg-white border-r border-slate-200 text-slate-800 
        dark:bg-[#0f172a] dark:border-slate-800 dark:text-white ${className || ""}`}
    >
      {/* Logo Header */}
      <div className="h-[80px] flex items-center px-8 border-b border-slate-200 dark:border-slate-800/60">
        <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-white dark:to-slate-300">
          TechStore
        </h1>
      </div>

      {/* Menu Navigation */}
      <div className="p-4 flex flex-col gap-2 mt-4">
        {menuItems.map((item) => {
          const IconComponent = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 text-left w-full ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <IconComponent size={20} />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </div>

      {/* Nút Chuyển Đổi Dark Mode nằm cuối Sidebar */}
      <div className="absolute bottom-6 left-4 right-4">
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-3 w-full p-4 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          <span>{darkMode ? "Chế độ sáng" : "Chế độ tối"}</span>
        </button>
      </div>
    </div>
  )
}