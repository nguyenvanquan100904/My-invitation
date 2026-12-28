# Website Portfolio & CV Cá Nhân

Website giới thiệu bản thân và CV trực tuyến được xây dựng bằng **HTML, CSS và JavaScript thuần** (không cần cài đặt Node.js hay build tool). Giao diện tối giản, hiện đại, hỗ trợ chế độ **Sáng / Tối** và tối ưu hiển thị trên cả máy tính lẫn điện thoại.

## Cấu trúc thư mục

- `index.html` — Nội dung chính (Giới thiệu, Kinh nghiệm, Học vấn, Kỹ năng, Dự án, Liên hệ).
- `styles.css` — Hệ màu Sáng/Tối, bố cục responsive và định dạng **in / xuất PDF CV**.
- `script.js` — Chuyển theme, menu di động, lọc dự án, modal chi tiết, sao chép email và kiểm tra form.

## Cách xem website

Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge, Safari, Firefox).

## Cách tùy chỉnh thông tin của bạn

1. **Thông tin cá nhân, CV, kỹ năng, liên hệ:** Mở `index.html` và thay các thông tin mẫu (`Nguyễn Minh Anh`, `minhanh.dev@example.com`, kinh nghiệm, học vấn...).
2. **Chi tiết dự án (popup modal):** Mở `script.js` và chỉnh object `PROJECTS_DATA`.
3. **Màu nhấn (accent color):** Mở `styles.css` và đổi giá trị `--accent` ở `:root` (chế độ sáng) và `[data-theme="dark"]` (chế độ tối).
4. **Nhận tin nhắn thật từ form liên hệ:** Thay xử lý submit demo trong `script.js` bằng dịch vụ miễn phí như Formspree hoặc EmailJS.

## Xuất CV ra PDF

Nhấn nút **In / Lưu PDF CV** ở đầu trang (hoặc `Ctrl + P`) và chọn **Save as PDF**. CSS đã có `@media print` để ẩn các phần tương tác và trình bày CV gọn gàng.
"# My-invitation" 
"# My-invitation" 
