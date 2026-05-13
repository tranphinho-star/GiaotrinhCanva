const chapter1 = {
    id: 1,
    title: "Giới thiệu Canva & Đăng ký tài khoản",
    theory: [
        {
            title: "Canva là gì?",
            content: `<strong>Canva là nền tảng thiết kế đồ họa trực tuyến</strong> cho phép bất kỳ ai tạo ra thiết kế chuyên nghiệp mà không cần kinh nghiệm.
<h4>Đặc điểm nổi bật</h4>
<ul>
<li><strong>Giao diện kéo-thả:</strong> Trực quan, dễ sử dụng, không cần cài đặt phần mềm.</li>
<li><strong>Kho mẫu khổng lồ:</strong> Hơn 250.000 mẫu thiết kế cho mọi mục đích.</li>
<li><strong>Đa nền tảng:</strong> Sử dụng trên Web, iOS, Android, Windows, macOS.</li>
<li><strong>AI tích hợp:</strong> Magic Write, Magic Design, Text to Image giúp tăng năng suất.</li>
</ul>
<h4>Canva phù hợp với ai?</h4>
<table>
<tr><th>Đối tượng</th><th>Ứng dụng chính</th></tr>
<tr><td>Nhân viên văn phòng</td><td>Báo cáo, thuyết trình, infographic</td></tr>
<tr><td>Marketing</td><td>Social media, banner, poster, video</td></tr>
<tr><td>Giáo viên/Sinh viên</td><td>Bài giảng, poster, CV, portfolio</td></tr>
<tr><td>Doanh nghiệp nhỏ</td><td>Logo, namecard, brochure, website</td></tr>
</table>
<div class="tip">Canva được thành lập năm 2013 tại Australia, hiện có hơn 190 triệu người dùng trên 190 quốc gia.</div>`,
            image: "images/ch1_canva_intro.webp",
            imageCaption: "Giao diện trang chủ Canva với các loại thiết kế phổ biến"
        },
        {
            title: "So sánh Canva Free, Pro và Teams",
            content: `<strong>Chọn gói phù hợp với nhu cầu của bạn:</strong>
<table>
<tr><th>Tính năng</th><th>Free</th><th>Pro</th><th>Teams</th></tr>
<tr><td>Mẫu thiết kế</td><td>250K+</td><td><strong>610K+</strong></td><td><strong>610K+</strong></td></tr>
<tr><td>Ảnh/Video stock</td><td>1 triệu+</td><td><strong>100 triệu+</strong></td><td><strong>100 triệu+</strong></td></tr>
<tr><td>Dung lượng lưu trữ</td><td>5 GB</td><td><strong>1 TB</strong></td><td><strong>1 TB/người</strong></td></tr>
<tr><td>Brand Kit</td><td>❌</td><td><strong>✅ (1 bộ)</strong></td><td><strong>✅ (nhiều bộ)</strong></td></tr>
<tr><td>Background Remover</td><td>❌</td><td><strong>✅</strong></td><td><strong>✅</strong></td></tr>
<tr><td>Magic Resize</td><td>❌</td><td><strong>✅</strong></td><td><strong>✅</strong></td></tr>
<tr><td>AI Tools (Magic Write)</td><td>Giới hạn</td><td><strong>Không giới hạn</strong></td><td><strong>Không giới hạn</strong></td></tr>
<tr><td>Giá/tháng</td><td>Miễn phí</td><td>~$13/tháng</td><td>~$15/người/tháng</td></tr>
</table>
<div class="tip">Gói Free đủ dùng cho người mới. Nên nâng cấp Pro khi cần Brand Kit và xóa nền ảnh thường xuyên.</div>`
        },
        {
            title: "Đăng ký tài khoản Canva",
            content: `<strong>3 cách đăng ký tài khoản Canva miễn phí:</strong>
<ol>
<li><strong>Email:</strong> Truy cập <code>canva.com</code> → nhấn <code>Đăng ký</code> → nhập email và mật khẩu.</li>
<li><strong>Google Account:</strong> Nhấn <code>Tiếp tục với Google</code> → chọn tài khoản Gmail.</li>
<li><strong>Facebook/Apple:</strong> Đăng nhập nhanh bằng tài khoản mạng xã hội.</li>
</ol>
<h4>Thiết lập hồ sơ ban đầu</h4>
<ul>
<li>Chọn <strong>mục đích sử dụng</strong>: Cá nhân, Giáo dục, Doanh nghiệp nhỏ, Công ty lớn...</li>
<li>Canva sẽ <strong>gợi ý mẫu phù hợp</strong> dựa trên lựa chọn của bạn.</li>
<li>Có thể thay đổi sau trong <code>Settings</code>.</li>
</ul>
<div class="info">Giáo viên và sinh viên có thể đăng ký <strong>Canva for Education</strong> miễn phí với đầy đủ tính năng Pro!</div>`
        },
        {
            title: "Tổng quan giao diện trang chủ",
            content: `<strong>Các khu vực chính trên trang chủ Canva:</strong>
<table>
<tr><th>Khu vực</th><th>Chức năng</th></tr>
<tr><td><strong>Thanh tìm kiếm</strong></td><td>Tìm mẫu, ảnh, icon theo từ khóa</td></tr>
<tr><td><strong>Thanh bên trái</strong></td><td>Home, Templates, Projects, Brand, Apps</td></tr>
<tr><td><strong>Tạo thiết kế</strong></td><td>Nút "Tạo thiết kế" → chọn kích thước hoặc mẫu</td></tr>
<tr><td><strong>Thiết kế gần đây</strong></td><td>Danh sách file đã tạo/chỉnh sửa gần đây</td></tr>
<tr><td><strong>Dự án</strong></td><td>Tổ chức file theo thư mục</td></tr>
</table>
<h4>Các kích thước phổ biến</h4>
<ul>
<li><code>Presentation</code> - 1920×1080px (16:9)</li>
<li><code>A4 Document</code> - 210×297mm</li>
<li><code>Instagram Post</code> - 1080×1080px</li>
<li><code>Custom size</code> - Tự nhập kích thước</li>
</ul>
<div class="tip">Để tạo báo cáo, chọn <code>A4 Document</code> hoặc tìm kiếm "Report" trong mẫu.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Đăng ký & Khám phá",
            content: `<strong>Mục tiêu:</strong> Tạo tài khoản Canva và làm quen giao diện.
<ol>
<li>Truy cập <code>canva.com</code> và đăng ký tài khoản bằng Google.</li>
<li>Chọn mục đích sử dụng: <strong>Doanh nghiệp nhỏ</strong>.</li>
<li>Tạo một thiết kế <code>A4 Document</code> trống.</li>
<li>Tạo một thiết kế <code>Presentation</code> trống.</li>
<li>Quay lại trang chủ, tìm 2 file vừa tạo trong <strong>Thiết kế gần đây</strong>.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: So sánh gói dịch vụ",
            content: `<strong>Yêu cầu:</strong>
<ul>
<li>Truy cập trang <code>canva.com/pricing</code>.</li>
<li>Liệt kê <strong>5 tính năng</strong> chỉ có ở gói Pro mà bạn thấy hữu ích nhất.</li>
<li>Đánh giá: gói Free có đủ cho nhu cầu tạo báo cáo hàng tháng không? Tại sao?</li>
</ul>`,
            type: "exercise"
        },
        {
            title: "Thực tế: Lập kế hoạch thiết kế",
            content: `<strong>Dự án mini:</strong> Lên danh sách các loại thiết kế bạn cần tạo trong công việc.
<ol>
<li>Liệt kê <strong>ít nhất 5 loại tài liệu</strong> bạn thường xuyên tạo (báo cáo, thuyết trình, email...).</li>
<li>Xác định <strong>kích thước phù hợp</strong> cho mỗi loại trên Canva.</li>
<li>Ước tính gói Canva nào phù hợp với nhu cầu của bạn (Free/Pro/Teams).</li>
</ol>
<div class="tip">Bài tập này giúp bạn có cái nhìn tổng quan trước khi bắt tay vào thiết kế!</div>`,
            type: "real"
        }
    ],
    quiz: [
        {
            question: "Canva được thành lập vào năm nào và ở đâu?",
            options: ["2010 tại Mỹ", "2013 tại Australia", "2015 tại Anh", "2012 tại Canada"],
            answer: 1,
            explanation: "Canva được thành lập năm 2013 bởi Melanie Perkins, Cliff Obrecht và Cameron Adams tại Sydney, Australia."
        },
        {
            question: "Gói Canva Free cung cấp bao nhiêu dung lượng lưu trữ?",
            options: ["1 GB", "2 GB", "5 GB", "10 GB"],
            answer: 2,
            explanation: "Gói Free cung cấp 5 GB lưu trữ. Gói Pro nâng lên 1 TB."
        },
        {
            question: "Tính năng nào KHÔNG có trong gói Canva Free?",
            options: ["Sử dụng mẫu miễn phí", "Tải ảnh lên", "Background Remover", "Xuất file PDF"],
            answer: 2,
            explanation: "Background Remover (xóa nền ảnh) chỉ có trong gói Pro và Teams."
        },
        {
            question: "Kích thước chuẩn của một slide Presentation trên Canva là?",
            options: ["1080×1080px", "1920×1080px", "1280×720px", "2560×1440px"],
            answer: 1,
            explanation: "Presentation mặc định là 1920×1080px (tỷ lệ 16:9), phù hợp với máy chiếu và màn hình."
        },
        {
            question: "Để tạo báo cáo trên Canva, nên chọn kích thước nào?",
            options: ["Instagram Post", "A4 Document", "YouTube Thumbnail", "Business Card"],
            answer: 1,
            explanation: "A4 Document (210×297mm) là kích thước chuẩn cho báo cáo, phù hợp in ấn và xuất PDF."
        }
    ]
};
