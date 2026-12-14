> [Hướng dẫn deploy production hiện tại](DEPLOYMENT.md) — đọc điều kiện đồng bộ dependencies và rollback trước khi dùng `npm run deploy`.

# Infinilab website

Frontend Next.js của Infinilab.

## Chạy local

Từ thư mục gốc của repo:

```sh
npm ci
npm run dev
```

## Deploy production

Từ thư mục gốc của repo frontend:

```sh
npm ci && npm run deploy
```

Lệnh này cập nhật frontend tại `/root/infinilab/landing_page` và restart PM2 `infinilab-landing` trên cổng `3000`. API có script deploy riêng. Xem [hướng dẫn VPS](deploy/DEPLOY_VPS.md) để kiểm tra SSH, cấu hình build và lệnh deploy cả hai app.
