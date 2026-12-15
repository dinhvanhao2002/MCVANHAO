# MC Đinh Văn Hảo

## 1. Cài đặt

Cài Node.js 22 LTS kèm npm và Git. Mở PowerShell trong thư mục chứa package.json, kiểm tra `node -v`, `npm -v`, chạy `npm install`. Dự án dùng Rollup bản WebAssembly để tương thích với máy Windows chặn mô-đun Rollup native.

## 2. Xem trên máy

Chạy `npm run dev`, mở URL mà Vite in ra (thường là http://localhost:5173). Nhấn Ctrl+C để dừng. Không mở trực tiếp index.html bằng File Explorer.

## 3. Thay thông tin

Sửa các file UTF-8 trong src/data rồi lưu.

- profile.ts chứa tên, nghệ danh, thời gian làm nghề, thông tin cá nhân, lời giới thiệu, ID ảnh chính và chân dung. skills.ts chứa từng mục chuyên môn.
- socialLinks.ts nhận phone là số điện thoại, email là địa chỉ thư và zalo, facebook, tiktok là đường dẫn HTTPS đầy đủ. Để chuỗi rỗng nếu chưa có. Mẫu đặt lịch chỉ sao chép văn bản vào bộ nhớ tạm.
- services.ts chứa tên, mô tả, ID ảnh. Để ẩn riêng một dịch vụ, thêm dòng `services[0].enabled = false` cuối file, thay 0 bằng chỉ số tính từ 0.
- siteConfig.ts quản lý SEO, màu và URL. Điền URL công khai ổn định gồm https, không có dấu / cuối, rồi build lại. Nếu trống, build dùng CF_PAGES_URL hoặc localhost khi chạy trên máy.
- videos.ts nhận các mục dạng `{ title: "Tên video", url: "https://..." }`. Video mở qua liên kết ngoài. Mảng trống sẽ ẩn mục này.

## 4. Ảnh

Ảnh gốc tại thư mục chính được giữ riêng. Website dùng các bản WebP trong public/images/gallery. ID 0–3 tương ứng anhchandung1–4, 4 đến 7 lần lượt là anhchao, anhdockichban, anhgoc1 và anhhat.

Để thêm ảnh thứ chín, lưu 8-600.webp và 8-1800.webp theo chiều rộng tương ứng và giữ nguyên tỷ lệ. Thêm một mảng nhãn vào cuối danh sách trước .map trong gallery.ts. Điều chỉnh ratio nếu ảnh không vuông. Giữ thứ tự để ID cũ không đổi. Có thể thêm đối tượng bằng photos.push với id bằng photos.length, tags, src, thumb và ratio để dùng thư mục /images/profile/, /images/events/, /images/services/ hoặc /images/blog/. Chỉ gắn nhãn sự kiện thật khi đã xác nhận nguồn ảnh.

## 5. Sự kiện

Sao chép một đối tượng trong events.ts, thay slug bằng tên duy nhất không dấu nối bằng gạch ngang. Cập nhật title, time, place, role, cover (ID), album (mảng ID), body và video (URL hoặc chuỗi rỗng). Trang /su-kien/slug và mốc hành trình được tạo tự động. Sửa timeline.ts để thêm mốc riêng.

## 6. Blog

Thêm đối tượng vào mảng posts trong src/content/blog/index.ts theo mẫu sau, thay toàn bộ nội dung trước khi xuất bản.

```ts
{ slug: "ten-bai", title: "Tên bài", image: 0, category: "Kịch bản MC", body: "Đoạn đầu.\n\nĐoạn tiếp theo." }
```

Menu Blog, /blog và /blog/ten-bai tự xuất hiện khi có bài.

## 7. Build production

Chạy `npm run build` để kiểm tra TypeScript và tạo dist, sau đó `npm run preview` để xem. Với Chrome đã cài và preview ở cổng 4173, chạy `node check.mjs` từ cửa sổ khác để kiểm tra thư viện và trang sự kiện mẫu. Lệnh tạo lại 390.png và 1440.png. Kiểm tra sitemap.xml, robots.txt và metadata sau khi thiết lập URL.

## 8. GitHub

Tạo kho trống trên GitHub, thay URL mẫu bằng URL kho của bạn rồi chạy tại thư mục dự án.

```sh
git init
git add .
git commit -m "Website MC Đinh Văn Hảo"
git branch -M main
git remote add origin https://github.com/TAI-KHOAN/TEN-KHO.git
git push -u origin main
```

## 9. Cloudflare Pages

Trong Workers & Pages, tạo dự án Pages và chọn kết nối GitHub. Cấp quyền cho kho vừa tạo. Chọn nhánh production main, thư mục gốc mặc định, lệnh build `npm run build`, đầu ra `dist`. Đặt NODE_VERSION bằng 22. Lưu và triển khai. Mở URL HTTPS pages.dev được cấp, điền vào siteConfig.ts, commit và push. Các lần push lên main sẽ tự build lại. Thử tải lại trang sự kiện trực tiếp. File public/_redirects cung cấp đường dẫn dự phòng cho SPA.

[Hướng dẫn tích hợp Git của Cloudflare](https://developers.cloudflare.com/pages/get-started/git-integration/)

## 10. Tên miền riêng

Mở dự án Pages, chọn Custom domains và thêm tên miền. Làm theo bước xác minh DNS trên màn hình. Với miền gốc, thêm miền vào tài khoản Cloudflare và cấu hình nameserver theo hướng dẫn. Với tên miền phụ dùng DNS bên ngoài, liên kết tên miền trong Pages trước rồi thêm CNAME trỏ tới địa chỉ pages.dev. Sau khi HTTPS hoạt động, sửa siteConfig.ts và push lại.

[Hướng dẫn tên miền của Cloudflare](https://developers.cloudflare.com/pages/configuration/custom-domains/)
# MCVANHAO
