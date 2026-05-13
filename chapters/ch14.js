const chapter14 = {
    id: 14,
    title: "Canva cho Doanh nghiệp",
    theory: [
        {
            title: "Canva Teams - Quản lý nhóm",
            content: `<strong>Canva Teams dành cho tổ chức/doanh nghiệp:</strong>
<h4>Tính năng Teams</h4>
<table>
<tr><th>Tính năng</th><th>Mô tả</th></tr>
<tr><td><strong>Nhiều Brand Kit</strong></td><td>Mỗi phòng ban/sản phẩm 1 Brand Kit riêng</td></tr>
<tr><td><strong>Template locking</strong></td><td>Khóa element, chỉ cho sửa phần cho phép</td></tr>
<tr><td><strong>Approval workflow</strong></td><td>Quy trình phê duyệt thiết kế</td></tr>
<tr><td><strong>Brand controls</strong></td><td>Giới hạn font, màu nhân viên được dùng</td></tr>
<tr><td><strong>Analytics</strong></td><td>Theo dõi sử dụng, templates phổ biến</td></tr>
<tr><td><strong>SSO</strong></td><td>Đăng nhập một lần qua hệ thống công ty</td></tr>
</table>`
        },
        {
            title: "Workflow phê duyệt thiết kế",
            content: `<strong>Quy trình phê duyệt đảm bảo chất lượng và nhất quán:</strong>
<ol>
<li><strong>Tạo:</strong> Nhân viên thiết kế từ template đã duyệt.</li>
<li><strong>Submit:</strong> Gửi yêu cầu phê duyệt.</li>
<li><strong>Review:</strong> Người phê duyệt xem xét, comment.</li>
<li><strong>Approve/Reject:</strong> Duyệt hoặc yêu cầu sửa.</li>
<li><strong>Publish:</strong> Sau khi duyệt → xuất bản/chia sẻ.</li>
</ol>
<div class="tip">Template locking + Approval workflow = đảm bảo <strong>mọi báo cáo đều đúng chuẩn thương hiệu</strong>.</div>`
        },
        {
            title: "Quản lý Template doanh nghiệp",
            content: `<strong>Tạo hệ thống template chuẩn cho công ty:</strong>
<h4>Các template cần tạo</h4>
<ul>
<li>📊 <strong>Báo cáo tháng/quý:</strong> Layout chuẩn với logo, header, footer.</li>
<li>📋 <strong>Thuyết trình:</strong> Slide deck chuẩn cho mọi cuộc họp.</li>
<li>📧 <strong>Email header:</strong> Banner email marketing.</li>
<li>📱 <strong>Social media:</strong> Post Facebook, Instagram, LinkedIn.</li>
<li>🪪 <strong>Name card:</strong> Mẫu danh thiếp nhân viên.</li>
</ul>
<h4>Template locking</h4>
<ul>
<li>Khóa <strong>logo, footer, background</strong> → nhân viên không thể sửa.</li>
<li>Chỉ cho phép sửa <strong>text nội dung, ảnh</strong>.</li>
<li>Đảm bảo brand nhất quán ngay cả khi người không chuyên sử dụng.</li>
</ul>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Tạo hệ thống template",
            content: `<ol>
<li>Tạo <strong>Template báo cáo tháng</strong>: 5 trang, có header/footer cố định.</li>
<li>Tạo <strong>Template thuyết trình</strong>: 10 slide layout khác nhau.</li>
<li>Lưu cả 2 vào thư mục <strong>"Company Templates"</strong>.</li>
<li>Chia sẻ cho đồng nghiệp dùng thử.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Template locking trong Canva Teams dùng để?",
            options: ["Khóa file không cho mở", "Khóa element, chỉ cho sửa phần cho phép", "Mã hóa template", "Xóa template cũ"],
            answer: 1,
            explanation: "Template locking khóa logo, footer, brand elements - chỉ cho phép sửa nội dung."
        },
        {
            question: "Canva Teams có tính năng gì mà Pro không có?",
            options: ["Background Remover", "Approval workflow", "Magic Write", "PDF Export"],
            answer: 1,
            explanation: "Approval workflow (quy trình phê duyệt) chỉ có trong gói Canva Teams."
        },
        {
            question: "Bao nhiêu Brand Kit có thể tạo trong Canva Teams?",
            options: ["1", "3", "Nhiều (theo phòng ban)", "Không giới hạn"],
            answer: 2,
            explanation: "Canva Teams cho phép tạo nhiều Brand Kit, phù hợp cho từng phòng ban/sản phẩm."
        }
    ]
};
