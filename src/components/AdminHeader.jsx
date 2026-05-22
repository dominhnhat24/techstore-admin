import { Search, Bell } from "lucide-react"

export default function AdminHeader() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 flex items-center justify-between">

      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          Quản lý hệ thống TechStore
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="relative">

          <Search
            className="absolute left-3 top-3 text-slate-400"
            size={18}
          />

          <input
            placeholder="Tìm kiếm..."
            className="pl-10 pr-4 py-3 border border-slate-200 rounded-xl outline-none w-[260px]"
          />

        </div>

        <button className="w-12 h-12 rounded-xl border border-slate-200 flex items-center justify-center">
          <Bell size={20}/>
        </button>

        <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-xl">

          <img
            src="https://i.pravatar.cc/100"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <h3 className="font-semibold text-sm">
              Admin
            </h3>

            <p className="text-slate-500 text-xs">
              Quản trị viên
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}