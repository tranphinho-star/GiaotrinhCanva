const chapter8 = {
    id: 8,
    title: "Tạo Báo cáo - Nâng cao",
    theory: [
        {
            title: "Báo cáo kinh doanh hàng quý",
            content: `<strong>Cấu trúc báo cáo kinh doanh quý chuyên nghiệp:</strong>
<ol>
<li><strong>Trang bìa:</strong> Tiêu đề + logo + thời kỳ báo cáo.</li>
<li><strong>Highlights:</strong> 4-5 KPI chính bằng card lớn.</li>
<li><strong>Doanh thu:</strong> Biểu đồ cột + bảng số liệu chi tiết.</li>
<li><strong>So sánh:</strong> So với cùng kỳ năm trước (YoY).</li>
<li><strong>Thị trường:</strong> Biểu đồ tròn thị phần.</li>
<li><strong>Kế hoạch Q tiếp theo:</strong> Mục tiêu + chiến lược.</li>
</ol>
<h4>Mẹo trình bày</h4>
<ul>
<li>Dùng <strong>icon mũi tên ↑↓</strong> kèm màu xanh/đỏ cho tăng/giảm.</li>
<li>Mỗi trang chỉ trình bày <strong>1 ý chính</strong>.</li>
<li>Đặt <strong>callout box</strong> cho insight quan trọng.</li>
</ul>`
        },
        {
            title: "Báo cáo tiến độ dự án",
            content: `<strong>Project Report gồm các thành phần:</strong>
<table>
<tr><th>Phần</th><th>Nội dung</th><th>Element Canva</th></tr>
<tr><td><strong>Timeline</strong></td><td>Các milestone dự án</td><td>Lines + Circles + Text</td></tr>
<tr><td><strong>Progress</strong></td><td>% hoàn thành tổng thể</td><td>Shape (thanh ngang) + Text %</td></tr>
<tr><td><strong>Tasks</strong></td><td>Danh sách công việc</td><td>Table hoặc checklist</td></tr>
<tr><td><strong>Issues</strong></td><td>Rủi ro & giải pháp</td><td>Card với icon ⚠️</td></tr>
<tr><td><strong>Budget</strong></td><td>Chi phí thực tế vs kế hoạch</td><td>Stacked Bar Chart</td></tr>
</table>
<div class="tip">Dùng hệ thống <strong>đèn giao thông</strong> (🟢🟡🔴) để đánh giá nhanh tình trạng mỗi hạng mục.</div>`
        },
        {
            title: "Infographic báo cáo",
            content: `<strong>Biến báo cáo khô khan thành infographic hấp dẫn:</strong>
<h4>Nguyên tắc thiết kế infographic</h4>
<ul>
<li><strong>Số lớn, chữ nhỏ:</strong> Con số nổi bật, giải thích bên dưới nhỏ hơn.</li>
<li><strong>Icon thay bullet:</strong> Dùng icon thay dấu chấm tròn.</li>
<li><strong>Color coding:</strong> Mỗi mục 1 màu riêng, nhất quán.</li>
<li><strong>Flow rõ ràng:</strong> Mắt đọc từ trên xuống hoặc trái → phải.</li>
<li><strong>Ít chữ:</strong> Mỗi section tối đa 2-3 dòng text.</li>
</ul>
<div class="info">Tìm mẫu <code>"Infographic Report"</code> trên Canva cho layout sẵn rất đẹp.</div>`
        },
        {
            title: "Báo cáo Annual Report",
            content: `<strong>Annual Report - Báo cáo thường niên chuyên nghiệp:</strong>
<h4>Cấu trúc đề xuất (15-20 trang)</h4>
<ol>
<li>Trang bìa sang trọng</li>
<li>Thông điệp từ lãnh đạo (1 trang)</li>
<li>Tổng quan công ty (1-2 trang)</li>
<li>Highlights & Achievements (2 trang)</li>
<li>Kết quả kinh doanh (3-4 trang, nhiều biểu đồ)</li>
<li>Hoạt động nổi bật (2-3 trang, nhiều ảnh)</li>
<li>Đội ngũ nhân sự (1 trang)</li>
<li>Kế hoạch năm tới (1-2 trang)</li>
<li>Trang cuối: Cảm ơn + Liên hệ</li>
</ol>
<div class="warning">Annual Report cần <strong>nhiều thời gian</strong>. Hãy bắt đầu từ template và dần dần tùy chỉnh.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Báo cáo tiến độ dự án",
            content: `<ol>
<li>Chọn template <code>"Project Report"</code>.</li>
<li>Tạo trang <strong>Timeline</strong> với 5 milestone.</li>
<li>Tạo trang <strong>Progress</strong> với 4 thanh tiến độ (Design 80%, Dev 60%, Test 30%, Deploy 0%).</li>
<li>Tạo trang <strong>Issues</strong> với 3 rủi ro, dùng hệ thống 🟢🟡🔴.</li>
<li>Xuất PDF 5 trang hoàn chỉnh.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập thực tế: Báo cáo tháng",
            content: `<strong>Tạo báo cáo hoạt động tháng của bộ phận bạn:</strong>
<ul>
<li>Sử dụng dữ liệu thực tế (hoặc giả lập).</li>
<li>Bao gồm: highlights, biểu đồ, so sánh tháng trước.</li>
<li>Tối thiểu 7 trang, có infographic.</li>
<li>Áp dụng brand color của công ty.</li>
</ul>`,
            type: "real"
        }
    ],
    quiz: [
        {
            question: "Hệ thống đèn giao thông (🟢🟡🔴) dùng để?",
            options: ["Trang trí báo cáo", "Đánh giá nhanh tình trạng hạng mục", "Phân biệt biểu đồ", "Chỉ dùng cho báo cáo an toàn"],
            answer: 1,
            explanation: "🟢 = tốt/đúng tiến độ, 🟡 = cần chú ý, 🔴 = có vấn đề/trễ tiến độ."
        },
        {
            question: "Annual Report thường có bao nhiêu trang?",
            options: ["3-5 trang", "5-10 trang", "15-20 trang", "50+ trang"],
            answer: 2,
            explanation: "Annual Report chuyên nghiệp thường 15-20 trang, đủ chi tiết nhưng không quá dài."
        },
        {
            question: "Nguyên tắc nào QUAN TRỌNG NHẤT khi thiết kế infographic?",
            options: ["Dùng nhiều font khác nhau", "Số lớn, chữ nhỏ - ít text", "Viết càng nhiều càng tốt", "Dùng nhiều màu sặc sỡ"],
            answer: 1,
            explanation: "Infographic ưu tiên trực quan: số liệu lớn nổi bật, giải thích ngắn gọn bên dưới."
        }
    ]
};
