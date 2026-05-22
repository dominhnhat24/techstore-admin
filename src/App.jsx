import { Routes, Route, Navigate } from "react-router-dom"
import AdminProducts from "./pages/AdminProducts"
import AdminOrders from "./pages/AdminOrders"
import AdminCustomers from "./pages/AdminCustomers"
import AdminReports from "./pages/AdminReports"
import AdminProductDetail from "./pages/AdminProductDetail" // ĐÃ THÊM: Import trang chi tiết sản phẩm vừa tạo ở bước 2

function App() {
  return (
    <Routes>
      {/* Tự động chuyển hướng về trang danh sách sản phẩm khi vào trang chủ */}
      <Route path="/" element={<Navigate to="/admin/products" replace />} />

      {/* Các tuyến đường chính của hệ thống Admin */}
      <Route path="/admin/dashboard" element={<AdminReports />} />
      <Route path="/admin/products" element={<AdminProducts />} />
      
      {/* ĐÃ THÊM: Tuyến đường cấu hình nhận ID động để xem chi tiết từng sản phẩm */}
      <Route path="/admin/products/:id" element={<AdminProductDetail />} />
      
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/customers" element={<AdminCustomers />} />
      <Route path="/admin/analytics" element={<AdminReports />} />
      <Route path="/admin/settings" element={<AdminProducts />} />
      
      {/* Nếu gõ sai đường dẫn, tự động đá về trang sản phẩm */}
      <Route path="*" element={<Navigate to="/admin/products" replace />} />
    </Routes>
  )
}

export default App