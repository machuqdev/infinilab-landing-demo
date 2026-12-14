> **Đối chiếu 19/11/2026:** hướng dẫn chính là [DEPLOYMENT.md](../DEPLOYMENT.md). Các bước mô hình `current/frontend`, process `infinilab-frontend`, cổng 3002 và ví dụ env/bootstrap bên dưới chỉ để tham khảo; không áp dụng vào production 3000 đang chạy.

# 🚀 Hướng Dẫn Chạy & Quản Lý Dự Án Bằng PM2 (Port 3000)

Tài liệu này hướng dẫn chi tiết cách cấu hình, build và vận hành dự án **Infinilab Website / Landing Page** trên máy chủ (VPS/Server) sử dụng **PM2** để chạy ngầm trên cổng **3000**.

---

## 📋 Yêu cầu môi trường

- **Node.js**: Phiên bản `>= 18.x` hoặc `>= 20.x` (LTS khuyến nghị).
- **NPM** hoặc **PNPM / Yarn**.
- **PM2**: Đã cài đặt toàn cục (`npm install -g pm2`).
- **Docker & Docker Compose**: Để chạy cơ sở dữ liệu MongoDB và MinIO Storage.

---

## 🛠️ Bước 1: Khởi động Dịch Vụ Phụ Trợ (MongoDB & MinIO)

Trước khi chạy Next.js, hãy đảm bảo cơ sở dữ liệu MongoDB và MinIO đã hoạt động:

```bash
# Di chuyển vào thư mục dự án
cd /root/infinilab/landing_page

# Khởi động Docker containers ngầm
docker compose up -d
# (hoặc: docker-compose up -d)

# Kiểm tra trạng thái containers (phải hiển thị trạng thái Up)
docker ps
```

---

## ⚙️ Bước 2: Thiết Lập Biến Môi Trường (.env)

Tạo hoặc kiểm tra file `.env` tại thư mục gốc của dự án:

```bash
cp .env.example .env
nano .env
```

Nội dung tối thiểu cần có:

```env
# Port chạy ứng dụng
PORT=3000
NODE_ENV=production

# MongoDB Database URI
MONGODB_URI="mongodb://127.0.0.1:27017/infinilab"

# Secret Passcode & Khóa bảo mật Admin
ADMIN_PASSCODE="infinilab2026"
CRON_SECRET_KEY="infinilab-secret-cron-2026"

# MinIO Object Storage
MINIO_ENDPOINT="127.0.0.1"
MINIO_PORT="9000"
MINIO_ACCESS_KEY="minioadmin"
MINIO_SECRET_KEY="miniopassword123"
MINIO_BUCKET_NAME="infinilab-media"
MINIO_PUBLIC_URL="/api/media"
```

---

## 📦 Bước 3: Cài Đặt Dependencies & Build Dự Án

Chạy các lệnh cài đặt thư viện và tạo bản build sản phẩm:

```bash
# 1. Cài đặt toàn bộ dependencies
npm install

# 2. Build ứng dụng Next.js
npm run build
```

*(Đảm bảo quá trình build kết thúc với thông báo `✓ Compiled successfully` và tạo thư mục `.next`).*

---

## 🚀 Bước 4: Khởi Chạy Ứng Dụng Bằng PM2

Dự án đã được tích hợp sẵn file cấu hình [ecosystem.config.js](file:///Users/macm1/Desktop/CreateTive/landingpage_infinilab/ecosystem.config.js).

### Cách 1: Chạy thông qua file `ecosystem.config.js` (Khuyên dùng)

```bash
# Khởi chạy tiến trình
pm2 start ecosystem.config.js

# Hoặc khởi chạy và tự động cập nhật biến môi trường
pm2 start ecosystem.config.js --update-env
```

---

### Cách 2: Chạy trực tiếp bằng dòng lệnh PM2 CLI

Nếu không dùng file ecosystem, bạn có thể chạy trực tiếp bằng một trong các lệnh sau:

```bash
# Sử dụng script npm start với biến PORT=3000
PORT=3000 pm2 start npm --name "infinilab-landing" -- start

# Hoặc gọi trực tiếp binary của Next.js (nhanh & nhẹ hơn)
PORT=3000 pm2 start node_modules/next/dist/bin/next --name "infinilab-landing" -- start -p 3000
```

---

## 💾 Bước 5: Lưu Trạng Thái & Tự Động Khởi Động Khi Reboot Server

Để PM2 tự động khôi phục ứng dụng mỗi khi VPS khởi động lại:

```bash
# 1. Lưu danh sách tiến trình hiện tại của PM2
pm2 save

# 2. Tạo script khởi động cùng hệ thống
pm2 startup
# (Chạy dòng lệnh hiển thị trên màn hình nếu PM2 yêu cầu cấp quyền sudo/root)
```

---

## 📊 Các Lệnh Quản Lý PM2 Thường Dùng

| Thao tác | Lệnh thực hiện |
| :--- | :--- |
| **Xem danh sách tiến trình** | `pm2 list` hoặc `pm2 status` |
| **Xem logs thời gian thực** | `pm2 logs infinilab-landing` |
| **Xem 50 dòng log gần nhất** | `pm2 logs infinilab-landing --lines 50` |
| **Theo dõi RAM / CPU** | `pm2 monit` |
| **Reload (Không gián đoạn)** | `pm2 reload infinilab-landing` |
| **Restart (Khởi động lại)** | `pm2 restart infinilab-landing` |
| **Dừng ứng dụng** | `pm2 stop infinilab-landing` |
| **Xóa khỏi danh sách PM2** | `pm2 delete infinilab-landing` |

---

## 🔄 Quy Trình Cập Nhật / Deploy Code Mới

Mỗi khi có code mới được cập nhật trên VPS:

```bash
cd /root/infinilab/landing_page

# 1. Kéo code mới hoặc nhận qua rsync
git pull origin main

# 2. Cài đặt các package mới (nếu có)
npm install --omit=dev

# 3. Build lại giao diện
npm run build

# 4. Reload lại PM2 không gây downtime
pm2 reload infinilab-landing
```

---

## ❓ Xử Lý Sự Cố (Troubleshooting)

1. **Cổng 3000 đã bị chiếm dụng bởi tiến trình khác:**
   ```bash
   # Tìm tiến trình đang chiếm cổng 3000
   lsof -i :3000
   # Kill tiến trình nếu cần
   kill -9 <PID>
   ```

2. **Lỗi `connect ECONNREFUSED 127.0.0.1:27017`:**
   - Kiểm tra MongoDB docker: `docker ps`.
   - Nếu container chưa chạy: `docker compose up -d`.

3. **Lỗi thiếu module sau khi deploy (`externalRequire`):**
   - Chạy lại `npm install --omit=dev` trên server rồi `pm2 restart infinilab-landing`.
