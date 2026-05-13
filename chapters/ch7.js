const chapter7 = {
    id: 7,
    title: "Biểu đồ & Trực quan hóa dữ liệu",
    theory: [
        {
            title: "Các loại biểu đồ trong Canva",
            content: `<strong>Canva hỗ trợ nhiều loại biểu đồ tích hợp sẵn:</strong>
<table>
<tr><th>Loại</th><th>Dùng khi</th><th>Ví dụ</th></tr>
<tr><td>📊 <strong>Bar (Cột)</strong></td><td>So sánh giá trị giữa các nhóm</td><td>Doanh thu theo quý</td></tr>
<tr><td>🥧 <strong>Pie (Tròn)</strong></td><td>Tỷ lệ phần trăm</td><td>Thị phần, cơ cấu chi phí</td></tr>
<tr><td>📈 <strong>Line (Đường)</strong></td><td>Xu hướng theo thời gian</td><td>Tăng trưởng doanh thu</td></tr>
<tr><td>🍩 <strong>Donut</strong></td><td>Tỷ lệ % (đẹp hơn Pie)</td><td>Phân bổ ngân sách</td></tr>
<tr><td>📊 <strong>Stacked Bar</strong></td><td>So sánh + tỷ lệ trong nhóm</td><td>Doanh thu theo sản phẩm/quý</td></tr>
<tr><td>🔵 <strong>Pictograph</strong></td><td>Trực quan bằng icon</td><td>Số lượng khách hàng</td></tr>
</table>
<div class="tip">Quy tắc chọn biểu đồ: <strong>So sánh → Bar</strong>, <strong>Tỷ lệ → Pie/Donut</strong>, <strong>Xu hướng → Line</strong>.</div>`
        },
        {
            title: "Thêm biểu đồ vào thiết kế",
            content: `<strong>Cách thêm và tùy chỉnh biểu đồ:</strong>
<ol>
<li>Vào tab <strong>Elements</strong> → tìm kiếm <code>"Chart"</code>.</li>
<li>Chọn loại biểu đồ → kéo vào canvas.</li>
<li>Click vào biểu đồ → nhấn <strong>"Edit"</strong> để mở bảng dữ liệu.</li>
<li>Nhập hoặc chỉnh sửa dữ liệu trong bảng.</li>
<li>Biểu đồ tự động cập nhật theo dữ liệu.</li>
</ol>
<h4>Tùy chỉnh biểu đồ</h4>
<ul>
<li><strong>Màu sắc:</strong> Click vào từng phần → đổi màu.</li>
<li><strong>Label:</strong> Hiện/ẩn nhãn dữ liệu.</li>
<li><strong>Legend:</strong> Vị trí chú thích (trên/dưới/trái/phải).</li>
<li><strong>Grid lines:</strong> Đường kẻ lưới ngang.</li>
</ul>`
        },
        {
            title: "Import dữ liệu từ Excel/CSV",
            content: `<strong>Canva hỗ trợ nhập dữ liệu từ bảng tính:</strong>
<h4>Cách import</h4>
<ol>
<li>Thêm biểu đồ vào canvas.</li>
<li>Click <strong>Edit</strong> → mở bảng dữ liệu.</li>
<li>Copy dữ liệu từ Excel (<code>Ctrl+C</code>).</li>
<li>Paste vào bảng dữ liệu Canva (<code>Ctrl+V</code>).</li>
<li>Biểu đồ tự động render theo dữ liệu mới.</li>
</ol>
<h4>Lưu ý quan trọng</h4>
<ul>
<li>Dữ liệu phải có <strong>header row</strong> (hàng tiêu đề).</li>
<li>Cột đầu tiên = <strong>nhãn (labels)</strong>.</li>
<li>Các cột tiếp theo = <strong>giá trị số</strong>.</li>
<li>Canva hỗ trợ tối đa <strong>12 cột dữ liệu</strong>.</li>
</ul>
<div class="warning">Nếu biểu đồ không hiển thị đúng, kiểm tra lại format dữ liệu: số phải là số, không có ký tự đặc biệt.</div>`
        },
        {
            title: "Thiết kế Dashboard đơn giản",
            content: `<strong>Tạo trang dashboard trên Canva:</strong>
<h4>Các thành phần dashboard</h4>
<ul>
<li><strong>KPI Cards:</strong> Dùng shape + text hiển thị số liệu chính (doanh thu, tăng trưởng %).</li>
<li><strong>Biểu đồ chính:</strong> 1-2 biểu đồ lớn chiếm 50% trang.</li>
<li><strong>Biểu đồ phụ:</strong> 2-3 biểu đồ nhỏ bổ sung.</li>
<li><strong>Timeline/Progress:</strong> Thanh tiến độ bằng shape.</li>
</ul>
<div class="tip">Tìm mẫu <code>"Dashboard"</code> hoặc <code>"Infographic"</code> trên Canva để có layout sẵn.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Tạo 4 loại biểu đồ",
            content: `<strong>Dữ liệu mẫu - Doanh thu theo quý (triệu VNĐ):</strong>
<table>
<tr><th>Quý</th><th>Sản phẩm A</th><th>Sản phẩm B</th></tr>
<tr><td>Q1</td><td>150</td><td>80</td></tr>
<tr><td>Q2</td><td>200</td><td>120</td></tr>
<tr><td>Q3</td><td>180</td><td>150</td></tr>
<tr><td>Q4</td><td>250</td><td>200</td></tr>
</table>
<ol>
<li>Tạo <strong>Bar Chart</strong> so sánh doanh thu A vs B.</li>
<li>Tạo <strong>Line Chart</strong> xu hướng tăng trưởng.</li>
<li>Tạo <strong>Pie Chart</strong> tỷ lệ doanh thu A:B cả năm.</li>
<li>Tạo <strong>Stacked Bar</strong> tổng hợp.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Dashboard KPI",
            content: `<strong>Tạo 1 trang Dashboard gồm:</strong>
<ul>
<li>3 KPI Cards: Tổng doanh thu, Tăng trưởng %, Số đơn hàng.</li>
<li>1 biểu đồ cột so sánh 4 quý.</li>
<li>1 biểu đồ donut phân bổ chi phí.</li>
<li>Áp dụng bảng màu thống nhất.</li>
</ul>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Loại biểu đồ nào phù hợp nhất để thể hiện xu hướng theo thời gian?",
            options: ["Pie Chart", "Bar Chart", "Line Chart", "Donut Chart"],
            answer: 2,
            explanation: "Line Chart (biểu đồ đường) thể hiện xu hướng tăng/giảm theo thời gian hiệu quả nhất."
        },
        {
            question: "Canva hỗ trợ tối đa bao nhiêu cột dữ liệu cho biểu đồ?",
            options: ["5 cột", "8 cột", "12 cột", "Không giới hạn"],
            answer: 2,
            explanation: "Canva hỗ trợ tối đa 12 cột dữ liệu cho mỗi biểu đồ."
        },
        {
            question: "Để import dữ liệu từ Excel vào biểu đồ Canva, cần?",
            options: ["Upload file .xlsx", "Copy-Paste vào bảng dữ liệu", "Kết nối API", "Dùng plugin Excel"],
            answer: 1,
            explanation: "Copy dữ liệu từ Excel (Ctrl+C) rồi Paste (Ctrl+V) vào bảng dữ liệu biểu đồ Canva."
        },
        {
            question: "Biểu đồ nào đẹp hơn Pie Chart khi thể hiện tỷ lệ %?",
            options: ["Bar Chart", "Line Chart", "Donut Chart", "Scatter Plot"],
            answer: 2,
            explanation: "Donut Chart là phiên bản hiện đại hơn của Pie, có vùng trống ở giữa để đặt text."
        }
    ]
};
