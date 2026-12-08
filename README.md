# hunghanguyen.github.io — HMST Studio

Trang thông tin chung cho mọi ứng dụng của HMST Studio (GitHub Pages, HTML tĩnh, không cần build).

## Cấu trúc

```
/                         Trang chủ: danh sách ứng dụng + liên hệ
/assets/site.css          Style dùng chung cho mọi trang
/assets/site.js           Nút chuyển Tiếng Việt / English
/assets/favicon.svg
/<ten-app>/privacy/       Chính sách quyền riêng tư của từng app
/404.html
```

## Thêm một sản phẩm mới

1. Copy thư mục `nostalgia-launcher/` thành `<ten-app>/` (chữ thường, nối bằng gạch ngang).
2. Trong `<ten-app>/privacy/index.html`, sửa:
   - `<title>`, hai thẻ `meta name="title-vi"` / `title-en`, `meta description`, `link rel="canonical"`
   - Tên app (`.doc-app`), ngày hiệu lực, nội dung hai bản `<article lang="vi">` và `<article lang="en">`
   - Mục lục (`<nav class="toc">`) và các `id` tiêu đề (`vi-…`, `en-…`) cho khớp
3. Trong `index.html`, copy một khối `<li class="product">` và sửa tên, mô tả, link.
4. Commit và push lên `main` — GitHub Pages tự cập nhật sau khoảng 1 phút.

URL chính sách sẽ là `https://hunghanguyen.github.io/<ten-app>/privacy/` — dán URL này vào Google Play Console.

## Quy ước

- Mỗi văn bản có hai thứ tiếng; phần tử chỉ hiện ở một thứ tiếng dùng `data-only="vi"` hoặc `data-only="en"`.
- Viết cho người dùng: không đưa tên package, tên quyền Android hay khoá cấu hình vào nội dung.
- Không đổi URL đã khai báo trên Play Console. Khi sửa chính sách, cập nhật ngày hiệu lực.
