# Landing Đêm Noel Diệu Kỳ — Dòng Máu Anh Hùng

Nguồn thiết kế: Figma [GP01](https://www.figma.com/design/LdkwYz9uPqR8O7zxE1UtH6/GP01?node-id=1564-928) › page **noel 2026** (desktop 1920px, mobile 640px).
Cấu trúc section / tên hàm / id theo landing [uu-dai-nap-24](https://dmah.zoneplay.vn/uu-dai-nap-24) để phần tích hợp API copy lại được.

## Xem thử

Trang dùng font cục bộ nên cần mở qua HTTP (mở thẳng `file://` trình duyệt sẽ chặn font):

```bash
npx serve recharge2026-12-14
# hoặc python -m http.server 8080
```

## Cấu trúc

```
index.html                 toàn bộ markup: header, tab1, section.landing > tab2/tab3/tab4, footer, #popup, canvas #snow
publics/css/style.css      1 file CSS, chia mục 0 → 14 theo từng section
publics/js/main.js         popup, đếm ngược, BXH, rung cây, mở mảnh châu lục (tab 3), hiệu ứng xuất hiện, stub API
publics/js/snow.js         tuyết rơi toàn màn hình (canvas, không dùng thư viện)
publics/images/            ảnh cắt từ Figma (webp)
publics/fonts/             Philosopher, UTM God's Word, Exo 2 (woff2 + ttf)
```

### Quy ước CSS

- `--u` = 1px trong file design: desktop `100vw / 1920`, mobile `100vw / 640`.
  Mọi kích thước ghi đúng số liệu Figma, ví dụ `height: calc(40 * var(--u))`.
- Toạ độ các khối dùng `%` theo section, comment ghi kèm `(x, y) w x h` trong Figma.
- Breakpoint desktop/mobile: **1023px** (landing cũ dùng 767px). Muốn đổi thì tìm/thay
  `max-width: 1023px` trong `style.css`.

### Section theo design

| Section  | Nội dung                                                               |
| -------- | ---------------------------------------------------------------------- |
| tab1     | hero: logo, đếm ngược, nút Lịch Sử / Hướng Dẫn / Kiểm Tra Nạp, đăng nhập, bảng điểm danh 7 ngày × 2 hàng |
| tab2      | Cây Thông Ước Nguyện: rung cây (1/10/50), Xem Quà, BXH đua top (mobile: mở popup BXH) |
| tab3      | Santa Vi Vu: 7 huy hiệu châu lục trên mây. Bấm **Vi Vu** tốn 1 lượt và mở ngẫu nhiên một mảnh chưa mở (xem mục "Tab 3 — mở mảnh châu lục" bên dưới) |
| tab4      | Shop Đổi Huyết Ấn: 3 trang quà (mobile: vuốt ngang + thanh cuộn ngang tự vẽ) |
| footer    | thông tin Gzone, ảnh 18+, badge "Đã phê duyệt G1" (link giấy phép) — cấu trúc giữ như landing cũ |

### Popup trên mobile/tablet

- Popup và nền mờ nằm **trên** header cố định (header z-index 11/12, nền mờ 13, popup 15). Mở popup
  thì header bị làm mờ và không bấm được.
- Popup không bao giờ cao hơn màn hình: tối đa `100dvh - 8vw`, nội dung dài cuộn bên trong.
- Đổi Điểm: mỗi gói xếp 4 ô quà một hàng, nút giá xuống dòng dưới. Tích Nạp: 3 cột trên điện thoại,
  4 cột từ 560px. BXH: ô quà co theo cột QUÀ; dưới 480px chỉ hiện icon.
- Trao Đổi Mảnh: các nút mảnh xếp 2 một hàng trên điện thoại, 4 một hàng từ 560px; cỡ chữ co theo
  `--su` để popup vừa màn 320px mà không phải cuộn.
- Điện thoại xoay ngang (viewport ≤ 520px cao): popup được thu nhỏ bằng `zoom: 0.7`.
- Đăng Nhập trên desktop: khung cao 710 nên cả khối "tiêu đề + form" được căn giữa theo chiều dọc
  (`justify-content: center`, `.content-popup { flex: none }`). Bản mobile khung cao theo nội dung nên
  không áp dụng.

### Tab 3 — mở mảnh châu lục

Số hiệu trên huy hiệu theo Figma: 1 Châu Âu, 2 Châu Á, 3 Châu Phi, 4 Châu Mỹ, 5 Châu Úc,
6 Nam Cực, 7 Bắc Cực. Mỗi lượt chơi mở ngẫu nhiên **một mảnh chưa mở**, nên tối đa 7 lượt là đủ bộ.

- Sân chơi `.stage` rộng 1920px, luôn căn giữa màn hình; mobile chỉ hiện đúng phần giữa 640px (x 640 → 1280)
  như design mobile.
- Lớp trong sân chơi, từ dưới lên: 8 `<img class="cloud">` → 7 `.hole` → 7 `.piece`.
  - `.cloud`: toạ độ / kích thước / độ mờ nằm trong CSS theo `nth-of-type` (`--x --y --w --h --b`, đơn vị px design).
  - `.hole`: nền là bản đồ không mây, bị một `mask-image` elip che kín; khi mở mảnh, `--k` chạy 0 → 1
    để elip mở rộng dần (= mây tan quanh châu lục).
  - `.piece`: huy hiệu số. Chưa mở = `piece-N.webp` (đỏ), đã mở = `piece-N-open.webp` (vàng).
- Luồng chơi (`playSantaGame()`): trừ 1 lượt → `rollSanta(index)` cho vệt sáng chạy lần lượt qua các
  mảnh chưa mở, chậm dần và dừng ở mảnh được mở → `openSantaPiece(index)` mở mây tan, đổi huy hiệu,
  hiện thông báo. Nút **Vi Vu** bị khoá trong lúc quay.
- HUD "Mảnh: x/7 · Lượt: n" chỉ hiện sau lượt chơi đầu tiên (trước đó để trống cho đúng design).
- Sự kiện `prefers-reduced-motion`: tắt mọi animation của tab 3 (bồng bềnh, lắc, quầng sáng, nảy khi
  trúng), mây và huy hiệu hiện thẳng, mở mây tan ngay lập tức.
- **Mây trôi và huy hiệu bồng bềnh**, làm theo `#xmClouds` của landing
  [mynuonsen.com/landing](https://mynuonsen.com/landing):
  - Khi tab 3 cuộn tới, main.js thêm class `floats-in` vào `.stage` (dùng chung cơ chế "hiện dần khi
    cuộn tới" với hàng BXH và thẻ quà: IntersectionObserver + 2 lớp dự phòng). Khi JS đang bật, mây và
    huy hiệu được ẩn (`scale: 0`) cho tới lúc này.
  - Mây pop vào trước (`cloudIn`, mỗi đám cách 0,1s), huy hiệu pop vào sau (`pieceIn`, bắt đầu từ 0,5s).
  - Sau đó: mây trôi qua lại 16 × 9px trong 4,5s (`cloudDrift`), huy hiệu nhấp nhô 9px trong 3,6s
    (`pieceBob`), lắc nhẹ ±4° (`pieceSway`), quầng sáng vàng nhịp 2,6s (`pieceGlow`). Mỗi đám mây /
    huy hiệu lệch pha nhau bằng `animation-delay`.
  - Máy có chuột: rê vào huy hiệu thì phóng 1.06. Trúng mảnh: huy hiệu nảy theo `pieceHit`.
  - Dùng các thuộc tính riêng `translate` / `rotate` / `scale` nên không đụng `transform` của trạng thái
    `.hot` / `.open`. Trình duyệt quá cũ không hỗ trợ các thuộc tính này thì không có hiệu ứng, nhưng mây
    và huy hiệu vẫn hiện bình thường.
- Popup **Trao Đổi Mảnh** (`#popup-doi-manh`, nút "Đổi Mảnh" → `exchangeShard()`): mã hội viên + nút
  Sao Chép, danh sách mảnh đang có để chọn, ô nhập mã người nhận, nút Gửi Mảnh (`sendShard()`).
- Dữ liệu trong `main.js`: `PIECES` (tên + ảnh huy hiệu), `SHARDS` (số mảnh đang có — quyết định mảnh
  nào hiện trong popup), `USER.code` (mã hội viên), `CONFIG.santa.turns` (số lượt mẫu = 10).

### Hiệu ứng xuất hiện của tab1 và tuyết rơi

Cả hai đều là phần thêm theo yêu cầu (Figma không có).

**Tab1 — các phần tử pop vào khi mở trang** (mục 9b trong `style.css`):

- main.js thêm class `intro-in` vào `.tab1` sau 0,3s kể từ khi trang sẵn sàng (chờ màn hình loading mờ bớt),
  dùng chung cơ chế "hiện dần khi cuộn tới" với BXH / thẻ quà / tab 3. Khi JS đang bật, các phần tử được ẩn
  (`opacity: 0`) cho tới lúc này.
- Thứ tự: logo → ruy băng thời gian → bảng điểm danh → 3 nút hành động (cách 0,08s) → nút đăng nhập →
  nhãn "Ngày 1 → 7" → 14 ô quà (mỗi ô cách 0,06s, hết sau khoảng 2,2s).
- Khối lớn dùng `introGrow` (phóng từ 50%), nút / ô quà dùng `introPop` (pop từ 0 kèm chút xoay), dòng chữ
  dùng `introRise` (trôi lên). Nút đăng nhập đã có sẵn nhịp phóng thu `zoomBtn` nên cho ảnh + chữ bên trong
  pop vào để không đè animation đó.
- `prefers-reduced-motion`: không animation, các phần tử hiện thẳng.

**Tuyết rơi toàn màn hình** (`publics/js/snow.js` + `<canvas id="snow">`):

- Canvas nằm cố định phủ hết màn hình, **trên** nội dung và header, **dưới** lớp popup (z-index 12; nền mờ 13,
  popup 15) nên tuyết không rơi lên chữ trong popup. `pointer-events: none` nên bấm xuyên được.
- Số hạt theo diện tích màn hình: 1 hạt / 6500px², kẹp trong 40 → 260 (1920 × 1080 = 260, điện thoại
  390px ≈ 51). Hạt to rơi nhanh và đậm hơn, hạt nhỏ chậm và mờ hơn; có gió nhẹ thổi qua lại. Màn dưới 768px
  thì hạt nhỏ lại (0,72×).
- Dừng vẽ khi tab ẩn, tính lại khi đổi cỡ cửa sổ, tắt hẳn khi `prefers-reduced-motion: reduce`.
- Chỉnh mật độ / cỡ hạt: các hằng `MIN_FLAKES`, `MAX_FLAKES`, `AREA_PER_FLAKE` ở đầu file và công thức
  `size` trong `createFlake()`. `#snow[data-flakes]` ghi số hạt hiện tại để tiện kiểm tra.

### Thanh cuộn ngang (mobile)

Thanh cuộn mặc định của trình duyệt bị ẩn toàn trang, và trên điện thoại nó chỉ hiện khi đang
vuốt, nên tab4 dùng một thanh cuộn tự vẽ luôn hiển thị: kéo "bóng" để cuộn, bấm vào ray để
lùi / tiến một thẻ. Dùng lại cho danh sách cuộn ngang khác bằng cách đặt:

```html
<div class="scrollbar-x" data-target=".selector-danh-sách" aria-hidden="true">
    <div class="scrollbar-x-thumb"></div>
</div>
```

rồi định vị `.scrollbar-x` cho phần tử đó trong `@media (max-width: 1023px)` (JS `initScrollbarX()`
tự gắn cho mọi `.scrollbar-x` có `data-target`).

## Việc cần làm trước khi lên production

Tìm `TODO` trong `index.html` và `publics/js/main.js`:

1. **API**: mọi chỗ ghi `TODO API` (đăng nhập, lấy code, kiểm tra nạp, lịch sử, rung cây,
   đổi huyết ấn / quà / điểm, và của tab 3: `gp01/santa/roll` mở mảnh, `gp01/santa/send-shard` gửi mảnh,
   nhận lượt chơi, nhận thưởng khi đủ 7 mảnh, Bộ Sưu Tập). Hiện tại bấm vào sẽ báo "đang chờ tích hợp API".
   Khi nối API: server nên tự chọn mảnh ngẫu nhiên và trả về `{ piece, turns }`, rồi gọi `rollSanta(piece - 1)`.
2. `CONFIG.demoMode`: đang `true` (xem giao diện không cần đăng nhập). Đặt `false` khi nối API xong.
3. `CONFIG.endTime`: thời gian kết thúc sự kiện (đang đặt tạm `2026-12-24T23:59:59+07:00`).
4. `THE_LE.tree` / `THE_LE.home`: nội dung thể lệ đang là chỗ trống "đang cập nhật".
   `THE_LE.santa` (thể lệ Santa Vi Vu) là bản nháp viết theo cơ chế mới — cần duyệt lại câu chữ.
5. `og:image` / `og:url` trong `<head>`: trỏ sang CDN và URL thật khi deploy
   (ảnh share mẫu: `publics/images/banner-share.webp` 1200×630).
6. Dữ liệu mẫu trong `main.js` (`BXH_TOP`, `TICH_NAP_GIFTS`, `DOI_DIEM_ROWS`, `TREE_REWARDS`,
   `SHARDS`, `USER`, `CONFIG.santa.turns`): số lượng/*00 là theo design, thay bằng dữ liệu API.

## Khác biệt so với file Figma (có chủ đích)

- Sửa lỗi chính tả: "Huyến Ấn" → "Huyết Ấn", "shop đôi huyết ấn" → "SHOP ĐỔI HUYẾT ẤN".
- Footer dùng dòng pháp lý hiện hành của trang đang live
  ("Số 66/QĐ-PTTH&TTĐT cấp ngày 10/02/2026", "Ông Bùi Đức Hồng"); file Figma vẫn là dòng cũ.
- Font SVN-Avo trên badge App Store không có sẵn → thay bằng font sans hệ thống.
- Phần không có trong design nhưng thêm vào để dùng được: popup Đăng Nhập, Lịch Sử,
  BXH (mobile), menu mobile, HUD mảnh/lượt của tab 3, thanh cuộn ngang (mobile) của tab4.
- Tab 3 — Figma chỉ có trạng thái đầu (7 huy hiệu đỏ đánh số) nên các trạng thái chơi là tự thiết kế:
  mảnh đã mở = huy hiệu vàng + mây tan thành elip quanh châu lục; vệt sáng chạy qua các mảnh khi quay.
- Tab 3 — mây trôi và huy hiệu bồng bềnh là hiệu ứng thêm theo yêu cầu (tham khảo `#xmClouds` của
  landing mynuonsen.com/landing), Figma không có. Độ lớn chuyển động lấy theo trang tham khảo (mây 16 × 9px,
  huy hiệu 9px); độ lắc chỉ ±4° thay vì ±6° vì huy hiệu ở đây là một khối liền nặng hơn.
- Hiệu ứng xuất hiện của các phần tử tab1 và tuyết rơi toàn màn hình là phần thêm theo yêu cầu, Figma
  không có (xem mục "Hiệu ứng xuất hiện của tab1 và tuyết rơi").
- Popup Đăng Nhập trên desktop: cả khối tiêu đề + form được căn giữa theo chiều dọc thay vì dính sát mép trên.
- Tab 3 — Figma chưa có bản mobile cho huy hiệu số, nên bố cục mobile (7 trên cùng, 1/2 hàng dưới,
  4 trái, 3 giữa, 5 phải, 6 dưới cùng) là tự xếp vào phần bản đồ hiện ra trên mobile; huy hiệu co còn 104px.
- Tab 3 — mây bản desktop: Figma đã sửa thành 8 đám mây có làm mờ, nhưng không đọc được toạ độ gốc
  (file chỉ xem qua link, không có token), nên vị trí / kích thước / độ mờ là số đo bằng cách khớp ảnh
  với frame "TAB 3" — rất sát nhưng không phải số liệu gốc. Bản mobile giữ 7 đám mây nét như design mobile.
- Popup Trao Đổi Mảnh: sửa lỗi chính tả của design "Chọn Mảnh Đuợc Muốn Tặng" → "Được"; các nút mảnh
  trong design đều ghi chữ mẫu "Mảnh 1 - Châu Mỹ" → thay bằng tên đúng từng mảnh.
- Khung popup (`popup/popup-bg.webp`): bản xuất từ Figma bị trong suốt 80% ở phần lòng (thấy trang
  xuyên qua) → đã làm đặc lại, áp dụng cho mọi popup.
- Footer giữ cấu trúc landing cũ (`.logo` / `.main-content` / `.warning`) kèm badge giấy phép
  `GameG1.svg` từ `giayphep.abei.gov.vn` mà design chưa có. Trên mobile footer dùng cỡ của
  landing cũ (chữ 3vw, cao ~260px ở màn 390px) thay cho cỡ chữ 12px của design 640 — cỡ design
  chỉ còn ~7px trên máy thật, không đọc được.
- 3 layer `Line 4 / Line 5 / Line 6` (đường giáp lát trắng 17%) trong tab1 không được dựng.
