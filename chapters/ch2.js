const chapter2 = {
    id: 2,
    title: "Giao diện & Công cụ cơ bản",
    theory: [
        {
            title: "Panel bên trái - Trung tâm tài nguyên",
            content: `<strong>Panel bên trái là nơi bạn tìm mọi tài nguyên thiết kế:</strong>
<table>
<tr><th>Tab</th><th>Chức năng</th><th>Phím tắt</th></tr>
<tr><td>🎨 <strong>Design</strong></td><td>Duyệt và áp dụng mẫu thiết kế</td><td>-</td></tr>
<tr><td>✨ <strong>Elements</strong></td><td>Hình dạng, icon, ảnh, video, chart</td><td><code>/</code></td></tr>
<tr><td>📝 <strong>Text</strong></td><td>Thêm tiêu đề, phụ đề, nội dung</td><td><code>T</code></td></tr>
<tr><td>📤 <strong>Uploads</strong></td><td>Tải lên ảnh, video, audio riêng</td><td>-</td></tr>
<tr><td>🏷️ <strong>Brand</strong></td><td>Logo, màu, font thương hiệu (Pro)</td><td>-</td></tr>
</table>
<div class="tip">Nhấn phím <code>/</code> để mở nhanh thanh tìm kiếm Elements.</div>`
        },
        {
            title: "Thanh công cụ phía trên",
            content: `<strong>Thanh công cụ thay đổi tùy theo đối tượng được chọn:</strong>
<h4>Khi chọn Text</h4>
<ul>
<li><strong>Font:</strong> Chọn kiểu chữ từ 3000+ font.</li>
<li><strong>Size:</strong> Cỡ chữ (có thể gõ số trực tiếp).</li>
<li><strong>Color:</strong> Màu chữ, hỗ trợ HEX, RGB.</li>
<li><strong>Effects:</strong> Shadow, Outline, Neon, Curve...</li>
</ul>
<h4>Khi chọn Hình ảnh</h4>
<ul>
<li><strong>Edit image:</strong> Crop, flip, filter, adjust.</li>
<li><strong>Transparency:</strong> Điều chỉnh độ trong suốt.</li>
<li><strong>Position:</strong> Layer order (trước/sau).</li>
</ul>`
        },
        {
            title: "Canvas - Vùng làm việc",
            content: `<strong>Thao tác cơ bản trên Canvas:</strong>
<table>
<tr><th>Thao tác</th><th>Cách làm</th></tr>
<tr><td><strong>Zoom</strong></td><td><code>Ctrl + +/-</code> hoặc <code>Ctrl + Scroll</code></td></tr>
<tr><td><strong>Fit to screen</strong></td><td><code>Ctrl + 0</code></td></tr>
<tr><td><strong>Pan</strong></td><td>Giữ <code>Space</code> + kéo chuột</td></tr>
<tr><td><strong>Grid view</strong></td><td>Xem tất cả trang dạng lưới</td></tr>
<tr><td><strong>Snap</strong></td><td>Tự động canh chỉnh khi kéo thả</td></tr>
</table>
<div class="tip">Sử dụng <code>Grid view</code> để có cái nhìn tổng quan khi báo cáo có nhiều trang.</div>`
        },
        {
            title: "Phím tắt quan trọng",
            content: `<strong>Nắm vững phím tắt giúp thiết kế nhanh hơn 3x:</strong>
<table>
<tr><th>Phím tắt</th><th>Chức năng</th></tr>
<tr><td><code>Ctrl+Z / Ctrl+Shift+Z</code></td><td>Undo / Redo</td></tr>
<tr><td><code>Ctrl+D</code></td><td>Duplicate</td></tr>
<tr><td><code>Ctrl+G</code></td><td>Group</td></tr>
<tr><td><code>T / R / C / L</code></td><td>Text / Rectangle / Circle / Line</td></tr>
<tr><td><code>Shift + kéo</code></td><td>Giữ tỷ lệ khi resize</td></tr>
<tr><td><code>Alt + kéo</code></td><td>Duplicate khi kéo</td></tr>
</table>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Khám phá giao diện",
            content: `<ol>
<li>Tạo thiết kế <code>A4 Document</code> mới.</li>
<li>Mở từng tab trên panel trái: Design, Elements, Text, Uploads.</li>
<li>Thêm 1 tiêu đề, 1 hình ảnh, 1 icon vào trang.</li>
<li>Thử zoom: <code>Ctrl++</code>, <code>Ctrl+-</code>, <code>Ctrl+0</code>.</li>
<li>Thêm 3 trang mới và chuyển sang Grid view.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Phím tắt",
            content: `<strong>Thực hành 10 phím tắt:</strong>
<ul>
<li>Tạo hình chữ nhật bằng <code>R</code>, duplicate bằng <code>Ctrl+D</code> 3 lần.</li>
<li>Chọn tất cả <code>Ctrl+A</code>, Group bằng <code>Ctrl+G</code>.</li>
<li>Undo 5 bước bằng <code>Ctrl+Z</code>, Redo lại bằng <code>Ctrl+Shift+Z</code>.</li>
</ul>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Phím tắt nào để thêm Text box mới trên Canva?",
            options: ["R", "T", "C", "L"],
            answer: 1,
            explanation: "T = Text, R = Rectangle, C = Circle, L = Line."
        },
        {
            question: "Tab nào trên panel trái chứa biểu đồ (Charts)?",
            options: ["Design", "Text", "Elements", "Brand"],
            answer: 2,
            explanation: "Biểu đồ nằm trong tab Elements."
        },
        {
            question: "Ctrl + G dùng để làm gì?",
            options: ["Tạo Grid", "Group các đối tượng", "Mở Guide", "Tạo Gradient"],
            answer: 1,
            explanation: "Ctrl + G dùng để Group nhiều đối tượng thành một nhóm."
        },
        {
            question: "Giữ phím nào khi kéo để giữ tỷ lệ đối tượng?",
            options: ["Ctrl", "Alt", "Shift", "Tab"],
            answer: 2,
            explanation: "Giữ Shift khi kéo góc đối tượng để duy trì tỷ lệ gốc."
        }
    ]
};
