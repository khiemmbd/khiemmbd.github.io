# Quy tắc frontend của Lorenia Reborn

- Chỉ dùng HTML tĩnh, SCSS và jQuery cho giao diện. Viết trực tiếp toàn bộ nội dung, kể cả danh sách và các thẻ lặp lại, trong `index.html`.
- Không dùng JavaScript hoặc jQuery để tạo, render, chèn hay thay thế HTML. Không dùng template JS, `innerHTML`, `document.write`, `createElement`, `$('<…>')`, `.html()`, `.append()` hoặc tải HTML động.
- jQuery chỉ xử lý tương tác trên phần tử đã có sẵn, như sự kiện, đóng/mở menu, đổi class, trạng thái ARIA và focus. Nội dung chính phải đọc được khi tắt JavaScript.
- Sửa giao diện trong `scss/`, biên dịch `main.scss` thành `styles.css` trước khi bàn giao. Không sửa thủ công CSS đã biên dịch.
- Khi cập nhật ZIP, kèm HTML, nguồn SCSS, CSS đã biên dịch, jQuery cục bộ, mã tương tác và tài nguyên của trang.
