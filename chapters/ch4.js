const chapter4 = {
    id: 4,
    title: "Hình ảnh & Thành phần",
    theory: [
        {
            title: "Upload và sử dụng hình ảnh",
            content: `<strong>Cách đưa hình ảnh vào thiết kế Canva:</strong>
<h4>3 nguồn ảnh chính</h4>
<table>
<tr><th>Nguồn</th><th>Cách truy cập</th><th>Ghi chú</th></tr>
<tr><td><strong>Upload</strong></td><td>Tab Uploads → kéo thả file</td><td>Ảnh riêng của bạn</td></tr>
<tr><td><strong>Canva Photos</strong></td><td>Tab Elements → Photos</td><td>Free + Pro stock</td></tr>
<tr><td><strong>Apps</strong></td><td>Pexels, Pixabay, Giphy</td><td>Ảnh miễn phí từ bên thứ 3</td></tr>
</table>
<h4>Định dạng hỗ trợ</h4>
<ul>
<li><strong>Ảnh:</strong> JPG, PNG, SVG, WebP, HEIC</li>
<li><strong>Video:</strong> MP4, MOV, GIF</li>
<li><strong>Kích thước tối đa:</strong> 25 MB/ảnh, 250 MB/video</li>
</ul>
<div class="tip">Dùng ảnh <strong>PNG trong suốt</strong> cho logo và icon trên nền màu.</div>`
        },
        {
            title: "Elements - Thành phần thiết kế",
            content: `<strong>Kho Elements đa dạng của Canva:</strong>
<table>
<tr><th>Loại</th><th>Mô tả</th><th>Dùng trong báo cáo</th></tr>
<tr><td><strong>Shapes</strong></td><td>Hình tròn, vuông, tam giác...</td><td>Tạo background, divider</td></tr>
<tr><td><strong>Lines</strong></td><td>Đường thẳng, đứt nét, mũi tên</td><td>Phân cách, sơ đồ</td></tr>
<tr><td><strong>Icons</strong></td><td>Biểu tượng đa chủ đề</td><td>Minh họa, bullet point</td></tr>
<tr><td><strong>Frames</strong></td><td>Khung ảnh hình dạng đặc biệt</td><td>Ảnh profile, team</td></tr>
<tr><td><strong>Charts</strong></td><td>Biểu đồ cột, tròn, đường</td><td>Trình bày dữ liệu</td></tr>
<tr><td><strong>Grids</strong></td><td>Bố cục chia ảnh</td><td>Gallery, so sánh</td></tr>
</table>`
        },
        {
            title: "Chỉnh sửa ảnh trong Canva",
            content: `<strong>Các công cụ chỉnh sửa ảnh tích hợp:</strong>
<ul>
<li><strong>Crop:</strong> Cắt ảnh theo tỷ lệ tùy chọn hoặc tự do.</li>
<li><strong>Flip:</strong> Lật ngang/dọc.</li>
<li><strong>Filter:</strong> 20+ bộ lọc màu có sẵn.</li>
<li><strong>Adjust:</strong> Brightness, Contrast, Saturation, Blur...</li>
<li><strong>Background Remover:</strong> Xóa nền tự động (Pro).</li>
<li><strong>Magic Eraser:</strong> Xóa đối tượng không mong muốn (Pro).</li>
</ul>
<div class="info">Trong báo cáo, dùng <strong>filter nhất quán</strong> cho tất cả ảnh để đồng bộ phong cách.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Trang ảnh cho báo cáo",
            content: `<ol>
<li>Tạo trang A4 mới, thêm tiêu đề "Hình ảnh hoạt động".</li>
<li>Upload 2 ảnh từ máy tính.</li>
<li>Thêm 2 ảnh từ thư viện Canva (tìm "office" hoặc "business").</li>
<li>Sử dụng <strong>Frame</strong> để đặt ảnh vào khung tròn và vuông bo góc.</li>
<li>Áp dụng cùng 1 filter cho tất cả ảnh.</li>
<li>Thêm caption dưới mỗi ảnh.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Kết hợp Elements",
            content: `<strong>Tạo trang infographic đơn giản:</strong>
<ul>
<li>Dùng 4 <strong>icon</strong> đại diện cho 4 bộ phận (Sales, Marketing, IT, HR).</li>
<li>Mỗi icon đặt trong 1 <strong>shape</strong> hình tròn có màu khác nhau.</li>
<li>Nối các icon bằng <strong>lines</strong> (đường mũi tên).</li>
<li>Thêm text mô tả bên cạnh mỗi icon.</li>
</ul>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Kích thước tối đa cho một ảnh upload lên Canva là?",
            options: ["5 MB", "10 MB", "25 MB", "100 MB"],
            answer: 2,
            explanation: "Canva cho phép upload ảnh tối đa 25 MB và video tối đa 250 MB."
        },
        {
            question: "Tính năng Background Remover có ở gói nào?",
            options: ["Free", "Pro và Teams", "Chỉ Teams", "Tất cả các gói"],
            answer: 1,
            explanation: "Background Remover là tính năng premium, chỉ có ở gói Pro và Teams."
        },
        {
            question: "Nên dùng định dạng ảnh nào cho logo trên nền màu?",
            options: ["JPG", "PNG trong suốt", "BMP", "GIF"],
            answer: 1,
            explanation: "PNG hỗ trợ nền trong suốt (transparency), phù hợp đặt logo lên mọi nền."
        },
        {
            question: "Frame trong Canva dùng để làm gì?",
            options: ["Tạo border cho trang", "Đặt ảnh vào khung hình dạng", "Thêm hiệu ứng", "Tạo animation"],
            answer: 1,
            explanation: "Frame cho phép đặt ảnh vào các khung hình đặc biệt (tròn, oval, ngôi sao...)."
        }
    ]
};
