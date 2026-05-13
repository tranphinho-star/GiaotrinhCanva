const chapter15 = {
    id: 15,
    title: "Dự án thực tế tổng hợp",
    theory: [
        {
            title: "Dự án 1: Báo cáo kinh doanh hàng tháng",
            content: `<strong>Tạo báo cáo kinh doanh tháng hoàn chỉnh (8 trang):</strong>
<h4>Cấu trúc</h4>
<ol>
<li><strong>Trang bìa:</strong> Logo + "Báo cáo kinh doanh tháng 5/2026"</li>
<li><strong>Highlights:</strong> 4 KPI cards (Doanh thu, Tăng trưởng, Đơn hàng, Khách mới)</li>
<li><strong>Doanh thu:</strong> Bar chart theo tuần + Line chart xu hướng</li>
<li><strong>Sản phẩm:</strong> Top 5 sản phẩm bán chạy (table + donut chart)</li>
<li><strong>So sánh:</strong> Tháng này vs tháng trước (stacked bar)</li>
<li><strong>Thị trường:</strong> Pie chart phân bổ khu vực</li>
<li><strong>Issues:</strong> Vấn đề + Giải pháp (card layout)</li>
<li><strong>Kế hoạch:</strong> Mục tiêu tháng tới</li>
</ol>
<h4>Yêu cầu kỹ thuật</h4>
<ul>
<li>Sử dụng <strong>Brand Kit</strong> nhất quán</li>
<li>Mỗi trang có <strong>header + footer + số trang</strong></li>
<li>Tối thiểu <strong>4 biểu đồ</strong> khác loại</li>
<li>Xuất <strong>PDF Print</strong></li>
</ul>`
        },
        {
            title: "Dự án 2: Dashboard KPI",
            content: `<strong>Tạo 1 trang Dashboard tổng hợp KPI:</strong>
<h4>Layout đề xuất</h4>
<ul>
<li><strong>Hàng trên:</strong> 4 KPI cards với icon + số + % thay đổi</li>
<li><strong>Giữa trái:</strong> Bar chart doanh thu 6 tháng</li>
<li><strong>Giữa phải:</strong> Donut chart cơ cấu chi phí</li>
<li><strong>Dưới:</strong> Table top 5 sản phẩm / khu vực</li>
</ul>
<h4>Mẹo thiết kế</h4>
<ul>
<li>Dùng <strong>nền tối</strong> cho dashboard sang trọng.</li>
<li>KPI tăng = <strong>xanh ↑</strong>, giảm = <strong>đỏ ↓</strong>.</li>
<li>Dùng <strong>grid layout</strong> đều đặn.</li>
</ul>`
        },
        {
            title: "Dự án 3: Báo cáo tiến độ dự án",
            content: `<strong>Project Progress Report (6 trang):</strong>
<ol>
<li><strong>Bìa:</strong> Tên dự án + trạng thái tổng thể (🟢/🟡/🔴)</li>
<li><strong>Overview:</strong> Tóm tắt dự án, mục tiêu, phạm vi</li>
<li><strong>Timeline:</strong> Gantt chart đơn giản bằng shapes</li>
<li><strong>Progress:</strong> Thanh tiến độ cho từng module</li>
<li><strong>Risks:</strong> Bảng rủi ro + mức độ + giải pháp</li>
<li><strong>Next Steps:</strong> Kế hoạch tuần/tháng tới</li>
</ol>`
        },
        {
            title: "Dự án 4: Báo cáo Marketing Campaign",
            content: `<strong>Campaign Report với nhiều hình ảnh (8 trang):</strong>
<ul>
<li><strong>Campaign Overview:</strong> Mục tiêu, thời gian, ngân sách</li>
<li><strong>Channels:</strong> Biểu đồ phân bổ ngân sách theo kênh</li>
<li><strong>Results:</strong> Reach, Impressions, Clicks, Conversions</li>
<li><strong>Social Media:</strong> Ảnh screenshots các post hay nhất</li>
<li><strong>ROI Analysis:</strong> Chi phí/chuyển đổi, so sánh kênh</li>
<li><strong>Learnings:</strong> Bài học rút ra, đề xuất campaign tiếp</li>
</ul>`
        },
        {
            title: "Dự án 5: Annual Report chuyên nghiệp",
            content: `<strong>Báo cáo thường niên (15-20 trang):</strong>
<h4>Thách thức cuối cùng</h4>
<ol>
<li>Thiết kế <strong>trang bìa sang trọng</strong> với ảnh toàn trang.</li>
<li>Viết <strong>Message from CEO</strong> (dùng Magic Write).</li>
<li>Trang <strong>Company Profile</strong> với timeline thành tựu.</li>
<li>Trang <strong>Team</strong> với ảnh + chức danh (dùng Frame).</li>
<li><strong>5+ trang</strong> kết quả kinh doanh với biểu đồ đa dạng.</li>
<li>Trang <strong>Hoạt động CSR</strong> với gallery ảnh.</li>
<li>Trang <strong>Vision & Strategy</strong> cho năm tới.</li>
<li>Áp dụng <strong>TẤT CẢ kỹ năng</strong> đã học từ Ch1-14.</li>
</ol>
<div class="info">Đây là dự án cuối khoá. Hoàn thành xuất sắc = bạn đã thành thạo Canva!</div>`
        }
    ],
    exercises: [
        {
            title: "Dự án bắt buộc: Chọn 1 trong 5",
            content: `<strong>Chọn và hoàn thành 1 dự án:</strong>
<ul>
<li>📊 Dự án 1: Báo cáo kinh doanh tháng (8 trang)</li>
<li>📈 Dự án 2: Dashboard KPI (1 trang)</li>
<li>📋 Dự án 3: Báo cáo tiến độ dự án (6 trang)</li>
<li>📱 Dự án 4: Báo cáo Marketing Campaign (8 trang)</li>
<li>📕 Dự án 5: Annual Report (15-20 trang)</li>
</ul>
<h4>Tiêu chí đánh giá</h4>
<table>
<tr><th>Tiêu chí</th><th>Điểm</th></tr>
<tr><td>Brand consistency</td><td>20%</td></tr>
<tr><td>Layout & typography</td><td>20%</td></tr>
<tr><td>Data visualization</td><td>20%</td></tr>
<tr><td>Visual quality</td><td>20%</td></tr>
<tr><td>Content completeness</td><td>20%</td></tr>
</table>`,
            type: "real"
        },
        {
            title: "Bonus: Tạo Template cho team",
            content: `<strong>Nâng cao:</strong> Biến dự án thành template tái sử dụng.
<ol>
<li>Chuẩn hóa layout, màu sắc, font.</li>
<li>Thay nội dung thực bằng placeholder text.</li>
<li>Tạo <strong>hướng dẫn sử dụng</strong> 1 trang kèm theo.</li>
<li>Chia sẻ cho team dùng.</li>
</ol>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Báo cáo kinh doanh tháng nên có tối thiểu bao nhiêu biểu đồ?",
            options: ["1", "2", "4", "10"],
            answer: 2,
            explanation: "Tối thiểu 4 biểu đồ khác loại để thể hiện đa chiều dữ liệu kinh doanh."
        },
        {
            question: "KPI card tăng trưởng âm nên hiển thị màu gì?",
            options: ["Xanh ↑", "Đỏ ↓", "Vàng →", "Xám"],
            answer: 1,
            explanation: "Quy ước: Đỏ ↓ cho giảm/âm, Xanh ↑ cho tăng/dương. Dễ nhận biết trực quan."
        },
        {
            question: "Annual Report chuyên nghiệp nên có bao nhiêu trang?",
            options: ["5 trang", "10 trang", "15-20 trang", "50+ trang"],
            answer: 2,
            explanation: "15-20 trang đủ chi tiết, chuyên nghiệp nhưng không quá dài gây mất tập trung."
        },
        {
            question: "Dự án cuối khoá yêu cầu áp dụng kỹ năng nào?",
            options: ["Chỉ biểu đồ", "Chỉ text và ảnh", "Tất cả kỹ năng Ch1-14", "Chỉ AI features"],
            answer: 2,
            explanation: "Dự án cuối tổng hợp tất cả: text, ảnh, biểu đồ, brand, collaboration, AI, xuất file."
        }
    ]
};
