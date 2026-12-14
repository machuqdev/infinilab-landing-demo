# Deploy Landing InfiniLab

Đã đối chiếu với VPS ngày 19/11/2026. Domain: https://infinilab.vn (và `www.infinilab.vn`). PM2 của root: `infinilab-landing`, cổng 3000; thư mục `/root/infinilab/landing_page`.

## Script đang dùng

`package.json` ánh xạ `npm run deploy` đến `bash scripts/deploy.sh`. Từ thư mục project:

```bash
npm ci
BACKEND_URL=http://127.0.0.1:3001/api/v1 \
NEXT_PUBLIC_API_URL=https://api.infinilab.vn/api/v1 \
npm run deploy
```

Máy local cần Bash, Node/npm, SSH, rsync và SSH key đã nạp qua `ssh-add`. Script build Next.js **trên máy local**, rsync source và `.next` vào thư mục production, rồi restart `infinilab-landing` và kiểm tra HTTP nội bộ cổng 3000. Script hỗ trợ `SSH_CONTROL_PATH`; host/port/path đang cố định trong script.

`BACKEND_URL` được dùng để sinh rewrites lúc build. Kiểm tra local `.env.production.local`/các file env build để tránh đóng cấu hình dev vào artifact. `NEXT_PUBLIC_*` được nhúng vào JavaScript phía browser; sửa env trên VPS rồi restart không thay được giá trị đã build.

## Điểm cần xử lý trước bản cập nhật dependencies

Lockfile local và VPS hiện **khác nhau**. Script loại trừ `package-lock.json`, giữ `node_modules` trên VPS, không chạy `npm ci` ở server và không kiểm tra runtime dependencies khớp bản build. Vì vậy không thể bảo đảm bản có thay đổi dependencies sẽ chạy chỉ bằng lệnh deploy hiện tại.

Trước khi phát hành bản đó, chuẩn bị một bản build và dependencies Linux tương ứng cùng lockfile trong staging, rồi chuyển ứng dụng có phương án rollback. Không ghi đè `node_modules` của tiến trình đang chạy khi chưa có phương án khôi phục. Đây là giới hạn của script hiện có, chưa phải một quy trình staging được script tự động hóa.

Script cũng rsync thẳng vào thư mục đang chạy và chưa tự backup/rollback. Cần giữ bản source/build/dependencies trước deploy và chấp nhận khoảng gián đoạn khi restart; health check root không thay thế kiểm tra route/API thực tế. `next.config.mjs` đang có `typescript.ignoreBuildErrors=true`, nên Next build thành công chưa chứng minh TypeScript không lỗi.

## Env và vận hành trên VPS

Env được giữ lại khi rsync:

```text
/root/infinilab/landing_page/.env
/root/infinilab/landing_page/.env.production
```

Giữ `PORT=3000`, `NODE_ENV=production`, `BACKEND_URL=http://127.0.0.1:3001/api/v1`; base URL AI dùng `NINEROUTER_BASE_URL=https://9router.infinilab.cloud/v1`. Giữ credentials hiện có trên server, không chép secrets vào tài liệu.

```bash
pm2 describe infinilab-landing
pm2 logs infinilab-landing --lines 100 --nostream
curl -fsS http://127.0.0.1:3000/ >/dev/null
curl -fsS https://infinilab.vn/ >/dev/null
```

Sau khi sửa biến chỉ dùng runtime, restart riêng `pm2 restart infinilab-landing --update-env`. Biến public hoặc rewrites cần build/deploy lại. PM2 thực tế hiện chạy `npm start` từ thư mục production; script restart theo tên nên giữ cách khởi chạy đó.

## Mô hình cũ

Không dùng `deploy/deploy-vps.sh`, `prepare-vps.sh`, `rollback-vps.sh` hoặc mẫu `deploy/ecosystem.production.cjs` cho production hiện tại: chúng phục vụ mô hình `/root/infinilab/current/frontend`, PM2 `infinilab-frontend`, cổng **3002**, khác cấu hình đang chạy. [Tài liệu cũ](deploy/DEPLOY_VPS.md) giữ lại để tham khảo lịch sử.

API được deploy riêng theo [hướng dẫn API](../landingpage_infinilab_api/DEPLOY_VPS.md). Upload của Landing đi qua API và dùng MinIO `infinilab_minio`; không chạy Docker Compose lại chỉ để cập nhật frontend.
