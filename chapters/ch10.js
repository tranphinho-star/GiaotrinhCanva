const chapter10 = {
    id: 10,
    title: "Brand Kit & Nhận diện thương hiệu",
    theory: [
        {
            title: "Thiết lập Brand Kit",
            content: `<strong>Brand Kit giúp đảm bảo tính nhất quán trong mọi thiết kế:</strong>
<h4>Các thành phần Brand Kit</h4>
<table>
<tr><th>Thành phần</th><th>Mô tả</th><th>Số lượng</th></tr>
<tr><td><strong>Logo</strong></td><td>Logo chính, logo phụ, favicon</td><td>Tối đa 100 (Pro)</td></tr>
<tr><td><strong>Colors</strong></td><td>Bảng màu thương hiệu</td><td>100 màu/palette</td></tr>
<tr><td><strong>Fonts</strong></td><td>Font heading, body, accent</td><td>3 font/bộ</td></tr>
<tr><td><strong>Photos</strong></td><td>Ảnh thương hiệu</td><td>Không giới hạn</td></tr>
<tr><td><strong>Graphics</strong></td><td>Icon, pattern riêng</td><td>Không giới hạn</td></tr>
</table>
<h4>Cách thiết lập</h4>
<ol>
<li>Trang chủ → <strong>Brand</strong> (panel trái) → <strong>Brand Kit</strong>.</li>
<li>Upload logo → thiết lập bảng màu → chọn font.</li>
<li>Khi thiết kế, tất cả sẽ hiện trong tab <strong>Brand</strong>.</li>
</ol>
<div class="info">Gói Free cho 1 Brand Kit với 1 logo, 1 palette. Pro cho 100 logos và nhiều palette.</div>`
        },
        {
            title: "Tạo Template thương hiệu",
            content: `<strong>Tạo template riêng để tái sử dụng:</strong>
<ol>
<li>Thiết kế báo cáo mẫu với Brand Kit đã thiết lập.</li>
<li>Nhấn <code>Share</code> → <code>More</code> → <strong>"Template link"</strong>.</li>
<li>Hoặc lưu vào thư mục <strong>"Brand Templates"</strong>.</li>
<li>Đồng nghiệp có thể dùng template mà không thay đổi brand.</li>
</ol>
<div class="tip">Tạo template cho: Báo cáo tháng, Thuyết trình, Email header, Social media.</div>`
        },
        {
            title: "Áp dụng Brand Kit cho báo cáo",
            content: `<strong>Cách nhanh nhất để "brand hóa" một thiết kế:</strong>
<ul>
<li>Mở bất kỳ template → nhấn <strong>"Styles"</strong> trong tab Design.</li>
<li>Chọn Brand Kit → Canva tự động áp dụng màu + font thương hiệu.</li>
<li>Kiểm tra và tinh chỉnh nếu cần.</li>
</ul>
<h4>Quy tắc sử dụng màu thương hiệu</h4>
<table>
<tr><th>Thành phần</th><th>Dùng màu</th></tr>
<tr><td>Heading, accent</td><td>Màu chính (Primary)</td></tr>
<tr><td>Background section</td><td>Màu phụ (Secondary)</td></tr>
<tr><td>Body text</td><td>Đen hoặc xám đậm</td></tr>
<tr><td>Background trang</td><td>Trắng hoặc xám nhạt</td></tr>
</table>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Thiết lập Brand Kit",
            content: `<ol>
<li>Upload logo công ty (hoặc tạo 1 logo đơn giản trên Canva).</li>
<li>Thiết lập bảng màu: Primary, Secondary, Accent (3 màu).</li>
<li>Chọn 2 font: 1 cho Heading, 1 cho Body.</li>
<li>Tạo 1 trang báo cáo sử dụng Brand Kit vừa thiết lập.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Brand Kit trong Canva bao gồm những gì?",
            options: ["Chỉ logo", "Logo, màu, font", "Chỉ màu sắc", "Chỉ font chữ"],
            answer: 1,
            explanation: "Brand Kit gồm logo, bảng màu, font chữ, và có thể thêm ảnh/graphic thương hiệu."
        },
        {
            question: "Gói Free cho phép bao nhiêu Brand Kit?",
            options: ["Không có", "1 bộ giới hạn", "3 bộ", "Không giới hạn"],
            answer: 1,
            explanation: "Gói Free cho 1 Brand Kit với giới hạn: 1 logo, 1 palette. Pro mở rộng nhiều hơn."
        },
        {
            question: "Cách nhanh nhất để áp dụng brand cho template có sẵn?",
            options: ["Đổi từng element thủ công", "Dùng Styles trong tab Design", "Tạo lại từ đầu", "Export rồi import lại"],
            answer: 1,
            explanation: "Tab Design → Styles → chọn Brand Kit, Canva tự động thay đổi màu và font."
        }
    ]
};
