const chapter13 = {
    id: 13,
    title: "Xuất file & In ấn chuyên nghiệp",
    theory: [
        {
            title: "Các định dạng xuất file",
            content: `<strong>Canva hỗ trợ nhiều định dạng xuất:</strong>
<table>
<tr><th>Định dạng</th><th>Dùng cho</th><th>Chất lượng</th></tr>
<tr><td><strong>PDF Standard</strong></td><td>Xem trên màn hình, gửi email</td><td>Trung bình (72 dpi)</td></tr>
<tr><td><strong>PDF Print</strong></td><td>In ấn chuyên nghiệp</td><td>Cao (300 dpi)</td></tr>
<tr><td><strong>PNG</strong></td><td>Ảnh nền trong suốt, web</td><td>Cao, file lớn</td></tr>
<tr><td><strong>JPG</strong></td><td>Ảnh web, social media</td><td>Trung bình, file nhỏ</td></tr>
<tr><td><strong>SVG</strong></td><td>Logo, icon (Pro)</td><td>Vector, không pixel</td></tr>
<tr><td><strong>MP4</strong></td><td>Video, animation</td><td>Tùy chọn</td></tr>
<tr><td><strong>GIF</strong></td><td>Ảnh động ngắn</td><td>Trung bình</td></tr>
<tr><td><strong>PPTX</strong></td><td>Chuyển sang PowerPoint</td><td>Editable</td></tr>
</table>
<div class="tip">Cho báo cáo: dùng <strong>PDF Print</strong> khi in ấn, <strong>PDF Standard</strong> khi gửi email.</div>`
        },
        {
            title: "Cài đặt in ấn chuyên nghiệp",
            content: `<strong>Chuẩn bị file cho in ấn:</strong>
<h4>Bleed & Crop Marks</h4>
<ul>
<li><strong>Bleed:</strong> Vùng tràn viền 3mm, đảm bảo không bị viền trắng khi cắt.</li>
<li><strong>Crop Marks:</strong> Đường cắt giúp nhà in cắt chính xác.</li>
<li>Bật trong: <code>Share → Download → PDF Print → Show crop marks and bleed</code>.</li>
</ul>
<h4>Kiểm tra trước khi in</h4>
<ol>
<li>Xem lại <strong>tất cả các trang</strong> ở chế độ Preview.</li>
<li>Kiểm tra <strong>text không bị cắt</strong> ở mép trang.</li>
<li>Đảm bảo <strong>ảnh đủ resolution</strong> (không bị mờ).</li>
<li>Kiểm tra <strong>màu sắc</strong> trên màn hình (có thể khác khi in).</li>
</ol>
<div class="warning">Màu trên màn hình (RGB) khác màu in (CMYK). Luôn <strong>in thử 1 bản</strong> trước khi in hàng loạt.</div>`
        },
        {
            title: "Chọn trang và chất lượng xuất",
            content: `<strong>Tùy chọn khi xuất file:</strong>
<ul>
<li><strong>All pages:</strong> Xuất toàn bộ.</li>
<li><strong>Select pages:</strong> Chọn trang cụ thể (ví dụ: chỉ trang 1, 3, 5).</li>
<li><strong>Flatten PDF:</strong> Gộp tất cả layer, giảm dung lượng.</li>
<li><strong>Compress:</strong> Nén file để gửi email dễ hơn.</li>
</ul>
<div class="info">File PDF Print thường <strong>lớn hơn 5-10x</strong> so với PDF Standard. Chỉ dùng PDF Print khi thực sự cần in.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Xuất báo cáo đa định dạng",
            content: `<ol>
<li>Lấy báo cáo đã tạo ở chương trước.</li>
<li>Xuất <strong>PDF Standard</strong> → ghi nhận dung lượng file.</li>
<li>Xuất <strong>PDF Print</strong> với crop marks → so sánh dung lượng.</li>
<li>Xuất trang bìa dạng <strong>PNG</strong> nền trong suốt.</li>
<li>Xuất dạng <strong>PPTX</strong> → mở bằng PowerPoint kiểm tra.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Định dạng nào phù hợp nhất để in báo cáo?",
            options: ["PDF Standard", "PDF Print", "PNG", "JPG"],
            answer: 1,
            explanation: "PDF Print xuất ở 300 dpi, chất lượng cao nhất cho in ấn."
        },
        {
            question: "Bleed trong in ấn là gì?",
            options: ["Lỗi in", "Vùng tràn viền 3mm", "Loại mực in", "Kỹ thuật cắt giấy"],
            answer: 1,
            explanation: "Bleed là vùng mở rộng 3mm mỗi bên, đảm bảo không có viền trắng khi cắt."
        },
        {
            question: "PDF Print thường lớn hơn PDF Standard bao nhiêu lần?",
            options: ["Bằng nhau", "2x", "5-10x", "100x"],
            answer: 2,
            explanation: "PDF Print (300 dpi) lớn hơn PDF Standard (72 dpi) khoảng 5-10 lần."
        }
    ]
};
