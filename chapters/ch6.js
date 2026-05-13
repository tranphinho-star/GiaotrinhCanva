const chapter6 = {
    id: 6,
    title: "Tạo Báo cáo - Cơ bản",
    theory: [
        {
            title: "Chọn mẫu báo cáo phù hợp",
            content: `<strong>Canva có hàng ngàn mẫu báo cáo chuyên nghiệp:</strong>
<h4>Cách tìm mẫu</h4>
<ol>
<li>Trang chủ → Tìm kiếm <code>"Report"</code> hoặc <code>"Báo cáo"</code>.</li>
<li>Lọc theo: <strong>Miễn phí / Pro</strong>, <strong>Phong cách</strong>, <strong>Màu sắc</strong>.</li>
<li>Xem trước → Nhấn <strong>"Customize this template"</strong>.</li>
</ol>
<h4>Các loại mẫu báo cáo phổ biến</h4>
<table>
<tr><th>Loại</th><th>Từ khóa tìm</th><th>Dùng cho</th></tr>
<tr><td>Báo cáo kinh doanh</td><td>Business Report</td><td>Tổng kết hoạt động, doanh thu</td></tr>
<tr><td>Báo cáo dự án</td><td>Project Report</td><td>Tiến độ, KPI, milestone</td></tr>
<tr><td>Báo cáo hàng năm</td><td>Annual Report</td><td>Tổng kết năm, tầm nhìn</td></tr>
<tr><td>Báo cáo marketing</td><td>Marketing Report</td><td>Campaign, ROI, social media</td></tr>
<tr><td>Báo cáo tài chính</td><td>Financial Report</td><td>Doanh thu, chi phí, lợi nhuận</td></tr>
</table>
<div class="tip">Chọn mẫu có <strong>bố cục gần giống</strong> nội dung bạn cần, sau đó tùy chỉnh màu sắc và font.</div>`
        },
        {
            title: "Thiết kế trang bìa ấn tượng",
            content: `<strong>Trang bìa là ấn tượng đầu tiên - hãy làm thật tốt:</strong>
<h4>Các thành phần trang bìa</h4>
<ul>
<li><strong>Logo công ty:</strong> Góc trên trái hoặc giữa trang.</li>
<li><strong>Tiêu đề báo cáo:</strong> Font đậm, cỡ lớn (36-48px), nổi bật.</li>
<li><strong>Phụ đề:</strong> Kỳ báo cáo, phạm vi, bộ phận.</li>
<li><strong>Hình ảnh/Pattern:</strong> Background ảnh hoặc hình học.</li>
<li><strong>Thông tin bổ sung:</strong> Ngày tạo, người soạn, mật cấp.</li>
</ul>
<h4>3 phong cách trang bìa</h4>
<table>
<tr><th>Phong cách</th><th>Đặc điểm</th></tr>
<tr><td><strong>Minimalist</strong></td><td>Nền trắng, chỉ text và logo, nhiều white space</td></tr>
<tr><td><strong>Photo-based</strong></td><td>Ảnh toàn trang + overlay tối + text trắng</td></tr>
<tr><td><strong>Geometric</strong></td><td>Hình khối màu sắc, hiện đại, năng động</td></tr>
</table>`
        },
        {
            title: "Cấu trúc báo cáo chuẩn",
            content: `<strong>Cấu trúc một báo cáo chuyên nghiệp:</strong>
<ol>
<li><strong>Trang bìa</strong> - Tiêu đề, logo, thông tin cơ bản</li>
<li><strong>Mục lục</strong> - Danh sách nội dung + số trang</li>
<li><strong>Tóm tắt (Executive Summary)</strong> - Tổng quan 1 trang</li>
<li><strong>Nội dung chính</strong> - Chia theo mục, có biểu đồ</li>
<li><strong>Phân tích & Nhận xét</strong> - Đánh giá, so sánh</li>
<li><strong>Kết luận & Đề xuất</strong> - Kiến nghị hành động</li>
<li><strong>Phụ lục</strong> - Dữ liệu chi tiết, tham khảo</li>
</ol>
<div class="info">Mỗi mục nên bắt đầu bằng một trang riêng với <strong>tiêu đề mục lớn</strong> (section divider page).</div>`
        },
        {
            title: "Tạo trang Mục lục",
            content: `<strong>Mục lục giúp báo cáo dễ theo dõi:</strong>
<h4>Cách tạo mục lục trên Canva</h4>
<ol>
<li>Tạo trang mới sau trang bìa.</li>
<li>Thêm tiêu đề: <strong>"MỤC LỤC"</strong> hoặc <strong>"NỘI DUNG"</strong>.</li>
<li>Dùng <strong>Text box</strong> cho danh sách mục.</li>
<li>Dùng <strong>Lines</strong> (đường chấm) nối tên mục với số trang.</li>
<li>Hoặc dùng <strong>Table</strong> (Elements → Table) cho bố cục gọn gàng.</li>
</ol>
<div class="warning">Canva <strong>không có tính năng mục lục tự động</strong>. Bạn cần cập nhật số trang thủ công khi thêm/xóa trang.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Tạo báo cáo 5 trang",
            content: `<strong>Dự án:</strong> Tạo báo cáo kinh doanh quý 1/2026.
<ol>
<li><strong>Trang 1 - Bìa:</strong> Logo, tiêu đề "Báo cáo kinh doanh Q1/2026", ngày tháng.</li>
<li><strong>Trang 2 - Mục lục:</strong> Liệt kê 4 phần chính.</li>
<li><strong>Trang 3 - Tóm tắt:</strong> 3-4 bullet point tổng quan.</li>
<li><strong>Trang 4 - Nội dung:</strong> 2 đoạn văn + 1 hình ảnh.</li>
<li><strong>Trang 5 - Kết luận:</strong> Đề xuất + thông tin liên hệ.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập thực tế: Báo cáo bộ phận",
            content: `<strong>Tạo báo cáo tháng cho bộ phận của bạn:</strong>
<ul>
<li>Chọn 1 mẫu từ Canva Templates.</li>
<li>Thay thế nội dung mẫu bằng thông tin thực tế.</li>
<li>Đảm bảo có: bìa, mục lục, ít nhất 3 trang nội dung, kết luận.</li>
<li>Xuất PDF và gửi cho đồng nghiệp review.</li>
</ul>`,
            type: "real"
        }
    ],
    quiz: [
        {
            question: "Cấu trúc báo cáo chuẩn nên bắt đầu bằng trang nào?",
            options: ["Nội dung chính", "Trang bìa", "Kết luận", "Phụ lục"],
            answer: 1,
            explanation: "Trang bìa luôn là trang đầu tiên, tạo ấn tượng ban đầu cho người đọc."
        },
        {
            question: "Executive Summary nên dài bao nhiêu?",
            options: ["3-5 trang", "Tối đa 1 trang", "Nửa trang", "2 trang"],
            answer: 1,
            explanation: "Executive Summary nên gói gọn trong 1 trang, tóm tắt toàn bộ nội dung chính."
        },
        {
            question: "Canva có hỗ trợ tạo mục lục tự động không?",
            options: ["Có, trong gói Pro", "Có, tất cả gói", "Không, phải tạo thủ công", "Có, nhưng chỉ cho Presentation"],
            answer: 2,
            explanation: "Canva không có tính năng mục lục tự động. Bạn cần tạo và cập nhật số trang thủ công."
        },
        {
            question: "Từ khóa nào tìm mẫu báo cáo tổng kết năm trên Canva?",
            options: ["Monthly Report", "Annual Report", "Project Plan", "Business Card"],
            answer: 1,
            explanation: "Tìm 'Annual Report' để có mẫu báo cáo tổng kết hàng năm chuyên nghiệp."
        }
    ]
};
