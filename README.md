# wjcsasia – trang chủ + tin tức bằng HTML / CSS / JS thuần

Bản clone tĩnh của [trang chủ](https://game.ltgamesglobal.com/wjcsasia/?lang=zh-tw) và
[trang tin tức](https://game.ltgamesglobal.com/wjcsasia/news?lang=zh-tw) (danh sách tin + chi tiết tin)
của 問劍長生-亞洲服. Không dùng framework, không cần build, không có thư viện ngoài.

Bản clone mặc định hiển thị **tiếng Việt**. Thêm `?lang=zh-tw` trên URL (hoặc dùng ô chọn
ngôn ngữ góc phải) để xem lại bản tiếng Trung phồn thể như trang gốc.

## Chạy thử

Mở trực tiếp bằng trình duyệt là xem được, cả ba trang:

```
index.html                       trang chủ
news.html                        danh sách tin
news-detail.html?id=157          chi tiết một tin
```

Tham số URL giống trang gốc: `?lang=vi|zh-tw`, `&mid=...` (mã theo dõi trên link tải), `&id=` (mã tin).

Khi nối API thật, nên chạy qua một web server tĩnh để cookie và CORS hoạt động như trang gốc,
ví dụ `npx serve .` hoặc `python -m http.server 8080`.

## Ba trang và cách đánh địa chỉ

| Trang      | File trong bản clone            | Địa chỉ kiểu trang gốc |
| ---------- | ------------------------------- | ---------------------- |
| Trang chủ  | `index.html`                    | `/wjcsasia/?lang=...`  |
| Danh sách  | `news.html`                     | `/wjcsasia/news`       |
| Chi tiết   | `news-detail.html?id=157`       | `/wjcsasia/news/157`   |

Trang gốc là một SPA nên địa chỉ một bài viết có dạng `/wjcsasia/news/157`. Bản clone là các file tĩnh,
vì vậy mọi link trong site đều đi qua hai hàm của `ctx` trong `assets/js/boot.js`:

- `ctx.url('/news/157')` – tạo link tới một trang của site.
- `ctx.link(href)` – đổi một link lấy từ dữ liệu API (ví dụ `/wjcsasia/news?lang=vi`) sang file
  tương ứng; link ngoài site giữ nguyên. Hai hàm đều giữ nguyên `lang` và `mid`.

Nhờ vậy dữ liệu mẫu vẫn ghi link theo kiểu trang gốc và không cần sửa khi đổi cách đánh địa chỉ.
Nếu server của bạn có route thật như trang gốc, đặt `mapLinks = false` trong `api.js`.

## Cấu trúc

```
index.html             trang chủ
news.html              danh sách tin
news-detail.html       chi tiết tin
assets/
  css/  base.css       reset + font theo ngôn ngữ của thẻ <html lang>
        layout.css     thanh điều hướng, thanh nổi bên phải, menu mobile, footer, cookie
        home.css       nội dung trang chủ + carousel
        news.css       các trang con: danh sách tin, chi tiết tin
  js/   core.js        tính đơn vị rem theo cỡ màn hình + hàm tiện ích chung
        data.js        DỮ LIỆU MẪU zh-tw   -> window.MOCK_DATA['zh-tw'], chú thích từng trường
        data.vi.js     DỮ LIỆU MẪU tiếng Việt -> window.MOCK_DATA['vi'], bản dịch của data.js
        api.js         LỚP API: nơi thay dữ liệu mẫu bằng API của bạn
        boot.js        phần khởi động chung: đọc URL, gọi API init, gán SEO, đổi link, gắn footer
        qrcode.js      tạo mã QR, vẽ ra <canvas>
        slider.js      carousel: tự chạy, chạy vòng, kéo bằng chuột / ngón tay, coverflow
        layout.js      thanh điều hướng, thanh nổi, menu mobile, footer, banner cookie
        home.js        các khối nội dung trang chủ: banner, tin tức, nhân vật, tính năng
        news.js        danh sách tin: tab danh mục, tải thêm khi cuộn
        news-detail.js chi tiết tin
        main.js        khởi động trang chủ
  img/  94 ảnh (bản tải cục bộ)
```

Thứ tự nạp file JS: dữ liệu mẫu → `api.js` → thư viện → `boot.js` → `layout.js` → file của trang
→ `main.js` (chỉ trang chủ). Mỗi trang gọi `App.boot({ pageName, cookie, render })`; phần riêng
của trang chỉ viết hàm `render(app, ref)`.

Toàn trang dùng đơn vị rem: `1rem` = 1% chiều rộng thiết kế. Bốn dải màn hình: desktop từ 1180px,
màn lớn từ 1921px, tablet 769–1179px, mobile tới 768px.

## Ngôn ngữ

- Ngôn ngữ mặc định là `settings.defaultLang` trong `api.js` (hiện là `vi`).
- Mỗi ngôn ngữ là một file dữ liệu mẫu, đăng ký vào `window.MOCK_DATA[lang]`. Hai file có đúng
  cùng cấu trúc và tên khóa; bản tiếng Việt chỉ khác ở phần chữ (tiêu đề, mô tả, nội dung bài viết,
  thanh điều hướng, footer, thông báo…).
- **Tiếng Việt là bản clone tự dịch.** API của trang gốc chưa có `lang=vi` (trả về `status: 302`),
  nên khi tắt dữ liệu mẫu thì cần backend của bạn có tiếng Việt, hoặc đặt lại `defaultLang`.
- Chữ nằm trong ảnh (banner, tiêu đề các mục, thumbnail của tin) vẫn là tiếng Trung.
- Ngôn ngữ chưa có dữ liệu mẫu (ví dụ `?lang=en`) hiện tạm theo ngôn ngữ mặc định và báo trong Console.
- Muốn thêm ngôn ngữ: copy `data.js` thành `data.xx.js`, đổi mã trong `MOCK_DATA['xx']`, dịch phần chữ,
  rồi thêm thẻ `<script>` tương ứng vào ba file HTML.

## Nối API của bạn

Mọi dữ liệu đi qua `assets/js/api.js`, phần render không cần sửa.

```js
var settings = {
  gameId: 'wjcsasia',
  defaultLang: 'vi',
  apiBase: 'https://gameapi.ltgamesglobal.com',
  useMock: true,          // đổi thành false để gọi API thật
  timeout: 5000,
  pages: { home: 'index.html', news: 'news.html', details: 'news-detail.html' },
  mapLinks: true,
};
```

Năm hàm, mỗi hàm trả về Promise có cấu trúc như trang gốc mong đợi:

```
getInit({ game, lang, mid })                 -> { status, data: { game, config } }
getNews({ game, lang })                      -> { status, data: { newsBanner, newsCategory } }
getCategory({ game, lang })                  -> { status, data: { cateList: [{ id, name }] } }
getNewsList({ game, lang, category, page })  -> { status, data: { hasMore, list: [...] } }
getDetail({ game, lang, id })                -> { status, data: { info: { id, title, content, link, publishTime } } }
```

- `getNews` chỉ dùng ở trang chủ. `getCategory` + `getNewsList` ở danh sách tin. `getDetail` ở chi tiết tin.
- `hasMore = 1` nghĩa là còn trang kế tiếp. Tin có `link` khác rỗng thì bấm vào sẽ mở chính link đó
  (tab mới ở danh sách, chuyển hẳn ở trang chi tiết) thay vì trang chi tiết.
- Cách gọi của trang gốc (đã kiểm tra: cho phép CORS + cookie): `POST`, tham số trên query string,
  body rỗng, gửi kèm cookie.
  `POST https://gameapi.ltgamesglobal.com/news/getList?game=wjcsasia&lang=zh-tw&category=0&page=1`
- `status = 1` là thành công; `302` chuyển sang ngôn ngữ trong `data.lang`; `303` chuyển tới `data.url`;
  khác đi là lỗi và trang hiện thông báo `message`.

Nếu backend của bạn khác, sửa `apiBase` và các đường dẫn, hoặc viết lại thân hàm sao cho trả về
đúng cấu trúc trên.

**Về dữ liệu mẫu của tin:** tin chỉ cần nhập **một lần** trong `news.items` (mã tin, danh mục, ảnh,
tiêu đề, tóm tắt, ngày đăng, link, nội dung). `api.js` tự chia cho từng trang: trang chủ lấy 4 tin
mới nhất của mỗi danh mục (`HOME_PAGE_SIZE`), danh sách tin lấy 10 tin mỗi trang (`PAGE_SIZE`).
Phần render chỉ đọc các trường có trong file dữ liệu mẫu; API thật trả thừa trường thì bỏ qua.

Ảnh trong dữ liệu mẫu trỏ tới `assets/img/...`; API thật trả URL tuyệt đối (CDN) cũng dùng được.

## Khác biệt so với trang gốc

Trang chủ:

1. Mục trang chủ luôn được đánh dấu là đang chọn. Trang gốc chỉ đánh dấu khi URL không có dấu `/` cuối.
2. Con trỏ trên slider tính năng hiện hình bàn tay ngay từ đầu (trang gốc: sau lần kéo đầu tiên).
3. Kéo dải thumbnail nhân vật đi theo con trỏ 1:1. Trang gốc chia cho 100px cố định nên ở màn nhỏ dải di chuyển chậm hơn ngón tay.
4. Cửa sổ trình duyệt desktop hẹp hơn 768px có thanh cuộn cổ điển: bản clone đo lại chiều rộng khi thanh cuộn xuất hiện nên không bị cắt mép phải; trang gốc giữ số đo ban đầu và bị cắt khoảng 15px. Trên điện thoại và trong chế độ mô phỏng thiết bị, hai trang giống hệt nhau.
5. Mã QR có thể có hoa văn khác (cùng nội dung, quét được như nhau).
6. Màn rộng từ 1921 tới khoảng 2460px (ví dụ màn 2560 với Windows thu phóng 120–125%): trang gốc
   giữ chiều cao banner 12rem nên ảnh bị cắt hai bên và cụm nút tải rơi xuống dưới màn hình đầu.
   Bản clone cho chiều cao banner theo tỉ lệ ảnh thật (tới 12rem thì dừng) nên hiện đủ ảnh và nút tải
   nằm trong màn hình đầu. Từ khoảng 2460px trở lên hai trang giống nhau. Luật này nằm trong khối
   "Màn lớn" của `assets/css/home.css`; xoá khối `@supports` ở đó để làm y như trang gốc.

Trang tin:

7. Ở bản tiếng Việt, tiêu đề trong danh sách tin hiện tối đa 2 dòng và phần tóm tắt còn 1 dòng.
   Trang gốc cắt tiêu đề sau một dòng; chữ tiếng Việt dài hơn tiếng Trung nên phần lớn tiêu đề
   bị mất đoạn cuối, nhất là trên điện thoại. Chiều cao mỗi dòng tin không đổi. Quy tắc này nằm ở
   đoạn cuối `assets/css/news.css` (chỉ áp dụng khi `<html lang="vi">`); xoá đoạn đó để cắt đúng như
   trang gốc.
8. Bấm nhanh lần lượt nhiều tab khi API chậm: trang gốc có thể trộn danh sách của hai danh mục;
   bản clone bỏ qua phản hồi của lần tải cũ (`requestNo` trong `news.js`).

Chung:

9. Ô chọn ngôn ngữ có thêm "Tiếng Việt" (trang gốc không có).
10. Thẻ SEO (title, description, keywords) được gán bằng JS sau khi có dữ liệu, như trang gốc.
    Ba file HTML đặt sẵn giá trị tiếng Việt để có mặt ngay khi chưa chạy JS.
11. Link nạp tiền, trang tải game, trang chính sách riêng tư trỏ sang trang gốc. Các trang đó chưa được clone.

Đã kiểm tra bằng Chrome ở 6 cỡ màn hình (1280, 1920, 2560, 900, 390, 360):

- Bản `zh-tw` so với trang gốc: danh sách tin 378 phép đo và cả 9 bài viết (mỗi bài 324 phép đo)
  khớp hoàn toàn. Trang chủ (612 phép đo) chỉ khác ở điểm 1, 2, 9 và ở kiểu tính của nút
  "xem thêm" dành cho mobile khi nó đang ẩn (nút này không hiện ở cả hai trang nên không thấy khác).
- Banner đầu trang ở các cỡ 1280, 1920, 2560, 3840: kích thước và vị trí nút tải bằng trang gốc.
  Ở các cỡ 1921, 2048, 2133, 2304, 2460 ảnh không bị cắt (trang gốc cắt mất mỗi bên 3–276px, điểm 6).
- Điều hướng bằng chuột thật: 46 phép thử ở bản `zh-tw` (mở qua web server và mở trực tiếp bằng
  `file://`), 39 phép thử ở bản tiếng Việt (đổi ngôn ngữ, tab danh mục, menu mobile / tablet,
  banner cookie, mã tin không tồn tại, mở trực tiếp bằng `file://`).
- Bản tiếng Việt ở 1920, 1280, 900, 390: không tràn ngang, không ảnh hỏng, không lỗi runtime.

Chưa thử trên điện thoại thật, mới mô phỏng trong Chrome.

## Ghi chú

Hình ảnh, logo và văn bản trong `assets/img` cùng `data.js` thuộc về LTGAMES, chỉ nên dùng để
thử nghiệm. Khi đưa lên sản phẩm, hãy thay bằng tư liệu của bạn.
Bản dịch tiếng Việt trong `data.vi.js` do bản clone tự thực hiện để dễ đọc.
Lựa chọn đồng ý cookie được ghi vào `localStorage` với khóa `cookieAgree`.
