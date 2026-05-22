import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings
} from "lucide-react"

export default function AdminSidebar({ id, className }) {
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
        <button className="bg-blue-600 flex items-center gap-3 p-4 rounded-xl font-semibold text-white shadow-md shadow-blue-500/10 w-full text-left">
          <LayoutDashboard size={20}/>
          <span>Dashboard</span>
        </button>

        <button className="flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white w-full text-left">
          <Package size={20}/>
          <span>Sản phẩm</span>
        </button>

        <button className="flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white w-full text-left">
          <ShoppingCart size={20}/>
          <span>Đơn hàng</span>
        </button>

        <button className="flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white w-full text-left">
          <Users size={20}/>
          <span>Khách hàng</span>
        </button>

        <button className="flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white w-full text-left">
          <BarChart3 size={20}/>
          <span>Báo cáo</span>
        </button>

        <button className="flex items-center gap-3 p-4 rounded-xl font-medium transition-all duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white w-full text-left">
          <Settings size={20}/>
          <span>Cài đặt</span>
        </button>
      </div>
    </div>
  )
}