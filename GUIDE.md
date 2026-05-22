# Huong Dan Fix TechStore

## Van de chinh da giai quyet

### Truoc
- Du lieu san pham khong luu lai khi reload trang
- Chi co 3 san pham vi du hardcoded
- Khi them san pham moi, no bien mat sau khi refresh
- Database (top200) toan null khong co du lieu

### Sau
- Tat ca san pham duoc luu vao MSSQL database
- Du lieu persist (giu lau dai) - khong mat khi refresh
- CRUD hoan chinh: Them, Sua, Xoa, Xem
- Database day du du lieu

---

## Cac thay doi chinh

### 1. Backend - API Server (Node.js)

#### server/routes/productRoutes.js
- Them routes moi:
  - GET /:id        (Lay chi tiet san pham)
  - PUT /:id        (Sua san pham)
  - DELETE /:id     (Xoa san pham)

#### server/controllers/productController.js
- Them 3 functions moi:
  - getProductById()   -> SELECT * WHERE id
  - updateProduct()    -> UPDATE table SET ...
  - deleteProduct()    -> DELETE FROM table

#### server/server.js
- Them seeding logic:
  - Khi DB trong, tu dong them 3 san pham vi du
  - Tranh tinh trang app bi trong ngay dau

### 2. Frontend - React Client

#### src/pages/AdminProducts_new.jsx
- Hoan toan ket noi API:
  - fetchProducts() -> GET /api/products
  - handleSaveProduct() -> POST/PUT /api/products
  - handleDelete() -> DELETE /api/products/:id
  - Loading state khi dang fetch
- Khong con hardcoded data

#### src/App.jsx
- Import file moi:
  import AdminProducts from "./pages/AdminProducts_new"

#### vite.config.js
- Them proxy server:
  - /api -> http://localhost:5000
  - Giai quyet CORS issues

---

## Huong dan chay ung dung

### Buoc 1: Mo 2 terminal

Terminal 1 - Backend Server
```
cd server
npm install          
npm run dev          
```

Terminal 2 - Frontend Client
```
npm install          
npm run dev          
```

### Buoc 2: Mo browser
- Truy cap: http://localhost:5173
- Bam "Them san pham"
- Nhap thong tin
- Luu -> San pham xuat hien trong bang
- Refresh F5 -> San pham van con

---

## Kiem tra ky nang

| Tinh nang | Truoc | Sau |
|----------|-------|-----|
| Xem danh sach san pham | Hardcoded | Từ Database |
| Them san pham | Mat khi reload | Luu DB |
| Sua san pham | Hoat dong | Luu DB |
| Xoa san pham | Hoat dong | Xoa DB |
| Refresh trang | Reset du lieu | Giu du lieu |
| Tim kiem | Hoat dong | Hoat dong |
| Dark mode | Hoat dong | Hoat dong |

---

## Files Da Sua

- server/routes/productRoutes.js
- server/controllers/productController.js
- server/server.js
- server/package.json
- server/models/Product.js
- src/pages/AdminProducts_new.jsx (File moi)
- src/App.jsx
- vite.config.js

---

## Tong lai

Gio day ung dung TechStore hoan toan hoat dong voi:
- Luu tru du lieu lau dai
- CRUD API day du
- Ket noi Database thuc
- Giao dien day du
