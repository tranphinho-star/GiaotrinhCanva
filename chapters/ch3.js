const chapter3 = {
    id: 3,
    title: "Làm việc với Văn bản",
    theory: [
        {
            title: "Các loại Text trong Canva",
            content: `<strong>Canva cung cấp 3 loại text mặc định:</strong>
<table>
<tr><th>Loại</th><th>Cỡ chữ</th><th>Dùng cho</th></tr>
<tr><td><strong>Heading</strong></td><td>32-48px</td><td>Tiêu đề chính, trang bìa</td></tr>
<tr><td><strong>Subheading</strong></td><td>20-24px</td><td>Tiêu đề phụ, phân mục</td></tr>
<tr><td><strong>Body text</strong></td><td>14-16px</td><td>Nội dung chi tiết</td></tr>
</table>
<div class="tip">Trong báo cáo, sử dụng <strong>tối đa 2-3 font</strong> để giữ sự thống nhất.</div>`
        },
        {
            title: "Chọn & Kết hợp Font chữ",
            content: `<strong>Nguyên tắc kết hợp font chuyên nghiệp:</strong>
<h4>5 cặp font phổ biến cho báo cáo</h4>
<table>
<tr><th>Heading</th><th>Body</th><th>Phong cách</th></tr>
<tr><td>Montserrat Bold</td><td>Open Sans</td><td>Hiện đại, sạch sẽ</td></tr>
<tr><td>Playfair Display</td><td>Source Sans Pro</td><td>Thanh lịch, chuyên nghiệp</td></tr>
<tr><td>Roboto Bold</td><td>Roboto Light</td><td>Đơn giản, rõ ràng</td></tr>
<tr><td>Poppins Bold</td><td>Lato</td><td>Thân thiện, dễ đọc</td></tr>
<tr><td>Raleway Bold</td><td>Merriweather</td><td>Sang trọng, ấn tượng</td></tr>
</table>
<div class="info">Quy tắc vàng: <strong>Heading dùng Sans-serif đậm</strong>, <strong>Body dùng Sans-serif nhẹ</strong> hoặc Serif.</div>`
        },
        {
            title: "Định dạng văn bản nâng cao",
            content: `<strong>Các tùy chỉnh giúp text chuyên nghiệp hơn:</strong>
<ul>
<li><strong>Letter spacing:</strong> Tăng khoảng cách chữ cho heading (50-100).</li>
<li><strong>Line height:</strong> Giãn dòng 1.4-1.6 cho body text dễ đọc.</li>
<li><strong>Text alignment:</strong> Left cho body, Center cho heading.</li>
<li><strong>List:</strong> Bullet list và Numbered list cho nội dung có thứ tự.</li>
</ul>
<h4>Hiệu ứng chữ (Text Effects)</h4>
<table>
<tr><th>Effect</th><th>Mô tả</th><th>Phù hợp</th></tr>
<tr><td><strong>Shadow</strong></td><td>Đổ bóng chữ</td><td>Heading trên ảnh nền</td></tr>
<tr><td><strong>Outline</strong></td><td>Viền chữ</td><td>Poster, banner</td></tr>
<tr><td><strong>Neon</strong></td><td>Hiệu ứng phát sáng</td><td>Social media</td></tr>
<tr><td><strong>Curve</strong></td><td>Uốn cong chữ</td><td>Logo, badge</td></tr>
<tr><td><strong>Splice</strong></td><td>Chữ bị cắt ngang</td><td>Design sáng tạo</td></tr>
</table>
<div class="warning">Trong báo cáo chuyên nghiệp, <strong>KHÔNG nên dùng Neon, Curve</strong>. Chỉ dùng Shadow nhẹ nếu cần.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Thiết kế trang bìa với Text",
            content: `<ol>
<li>Tạo thiết kế A4 mới.</li>
<li>Thêm Heading: "BÁO CÁO KINH DOANH" - font Montserrat Bold, cỡ 36.</li>
<li>Thêm Subheading: "Quý 1/2026" - font Open Sans, cỡ 20.</li>
<li>Thêm Body text: Tên công ty, người tạo, ngày tháng.</li>
<li>Thử 3 hiệu ứng: Shadow, Outline, Splice.</li>
<li>Điều chỉnh Letter spacing cho Heading lên 100.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Kết hợp Font",
            content: `<strong>Thử 5 cặp font cho cùng một trang báo cáo:</strong>
<ul>
<li>Tạo 5 trang trong 1 file Canva.</li>
<li>Mỗi trang dùng 1 cặp font khác nhau từ bảng gợi ý.</li>
<li>So sánh và chọn cặp font bạn thích nhất.</li>
<li>Ghi chú lý do lựa chọn.</li>
</ul>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Cỡ chữ khuyến nghị cho Body text trong báo cáo là?",
            options: ["8-10px", "14-16px", "24-28px", "36-48px"],
            answer: 1,
            explanation: "14-16px là cỡ chữ tối ưu cho body text, đảm bảo dễ đọc trên giấy A4."
        },
        {
            question: "Nên dùng tối đa bao nhiêu font trong một báo cáo?",
            options: ["1 font", "2-3 font", "5-6 font", "Tùy thích"],
            answer: 1,
            explanation: "Tối đa 2-3 font giữ sự thống nhất và chuyên nghiệp cho thiết kế."
        },
        {
            question: "Hiệu ứng text nào KHÔNG nên dùng trong báo cáo chuyên nghiệp?",
            options: ["Shadow nhẹ", "Neon", "Bold", "Italic"],
            answer: 1,
            explanation: "Neon quá sặc sỡ cho báo cáo chuyên nghiệp. Shadow nhẹ có thể chấp nhận được."
        },
        {
            question: "Line height (giãn dòng) lý tưởng cho body text là?",
            options: ["1.0", "1.4-1.6", "2.0-2.5", "3.0"],
            answer: 1,
            explanation: "Line height 1.4-1.6 tạo khoảng cách vừa đủ, dễ đọc mà không quá thưa."
        }
    ]
};
