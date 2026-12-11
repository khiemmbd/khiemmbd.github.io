# E08 — Bản clone giao diện tĩnh MU ARENA (arenaglobal.asia)

Bản clone **giao diện tĩnh** của https://arenaglobal.asia/ : HTML + CSS + JS thuần, không backend, không gọi API.
Mọi trang đều mở được khi nhấp đúp file, không cần server.

## Cách xem

- Nhấp đúp `index.html`, hoặc
- Chạy server tĩnh tuỳ ý, ví dụ `npx serve E08`, rồi mở địa chỉ in ra.

## Cấu trúc

```
index.html                  Trang chủ + Tin tức (trang 1, "Tất cả")
ranking.html                Bảng xếp hạng (giao diện mẫu, 1 trạng thái)
tin-tuc/
  trang-2.html, trang-3.html          Danh sách "Tất cả" trang 2–3
  <id>-<ten-bai>.html   (17 file)     Chi tiết từng bài viết
chuyen-muc/
  tin-tuc.html  su-kien.html  bao-tri.html       Chuyên mục
  huong-dan.html  huong-dan-trang-2.html  huong-dan-trang-3.html
assets/
  css/landing.css            CSS chính (CSS gốc + mục "BỔ SUNG… SỬA LỖI RESPONSIVE" ở cuối file)
  css/landing-webplay.css    CSS nút "Chơi ngay trên web" (nguyên bản gốc)
  js/landing.js              JS gốc + 3 sửa nhỏ (có chú thích ngay tại chỗ sửa)
  ext/static.xx.fbcdn.net/   Ảnh emoji dùng trong bài viết (tải về cục bộ)
images/                     Logo, video nền hero (38 MB), ảnh chủng tộc
uploads/news/               Ảnh trong bài viết (ảnh nhúng base64 của site gốc đã tách thành file)
```

## Phần nào là tĩnh

- **Số người online**: một giá trị chụp tại thời điểm clone. Đồng hồ chạy theo giờ của máy.
- **Bảng xếp hạng**: chỉ có dữ liệu mẫu (Top Players – ARENA – trang 1). Các tab máy chủ/bảng, phân trang,
  bộ lọc giữ nguyên tham số URL kiểu site gốc (`ranking.html?tab=level&sv=0`) để về sau nối dữ liệu.
- **Liên kết ra ngoài** vẫn trỏ tới địa chỉ gốc: Tài khoản, Đăng ký, Đăng nhập, Chơi ngay trên web,
  Tải game PC/Android/iOS, Facebook, Discord.

## Sửa so với site gốc (để responsive và chạy được dạng tĩnh)

JS — `assets/js/landing.js`

1. Đồng hồ lấy giờ máy thay cho giờ server (bản gốc do PHP in ra).
2. Hiệu ứng hiện dần: đổi ngưỡng 12% sang "khối vào vùng nhìn thấy 30px là hiện" —
   bản gốc mở bài viết dài trên điện thoại ra màn hình trắng vì khối cao hơn màn hình không bao giờ đạt ngưỡng.
3. Nút "← Quay lại danh sách" quay về đúng trang trước đó (giữ vị trí cuộn).

CSS — cuối `assets/css/landing.css`

1. Từ 641px trở lên: tiêu đề/mô tả tin là `display:block` để dấu cắt `…` chạy đúng
   (bản gốc là `span` inline nên tiêu đề dài đè lên ngày đăng).
2. Menu ☰ cuộn được khi màn hình thấp; danh sách ngôn ngữ mở lên trên khi điện thoại xoay ngang.
3. Điện thoại (≤640px): tiêu đề tin xuống tối đa 2 dòng, ngày đặt dưới tiêu đề.

HTML

- `<title>` riêng cho từng trang; khai báo `width/height` + `loading="lazy"` cho ảnh;
  thêm `<noscript>` để nội dung vẫn hiển thị khi trình duyệt tắt JS.

Nội dung, hình ảnh và thương hiệu thuộc về chủ sở hữu arenaglobal.asia.
