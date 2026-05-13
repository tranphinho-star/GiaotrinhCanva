const chapter5 = {
    id: 5,
    title: "Màu sắc & Bố cục",
    theory: [
        {
            title: "Lý thuyết màu sắc cơ bản",
            content: `<strong>Hiểu màu sắc giúp thiết kế báo cáo chuyên nghiệp hơn:</strong>
<h4>Các mô hình phối màu</h4>
<table>
<tr><th>Mô hình</th><th>Mô tả</th><th>Ví dụ</th></tr>
<tr><td><strong>Monochromatic</strong></td><td>Các sắc độ của 1 màu</td><td>Xanh đậm → Xanh nhạt</td></tr>
<tr><td><strong>Complementary</strong></td><td>2 màu đối diện bánh xe màu</td><td>Xanh dương + Cam</td></tr>
<tr><td><strong>Analogous</strong></td><td>3 màu liền kề trên bánh xe</td><td>Xanh lá + Xanh dương + Tím</td></tr>
<tr><td><strong>Triadic</strong></td><td>3 màu cách đều trên bánh xe</td><td>Đỏ + Xanh dương + Vàng</td></tr>
</table>
<h4>Bảng màu cho báo cáo doanh nghiệp</h4>
<ul>
<li><strong>Chuyên nghiệp:</strong> Navy (#1B365D) + White + Light Gray</li>
<li><strong>Hiện đại:</strong> Teal (#00C4CC) + Dark Gray + White</li>
<li><strong>Sang trọng:</strong> Gold (#D4AF37) + Black + White</li>
<li><strong>Sáng tạo:</strong> Coral (#FF6B6B) + Navy + Cream</li>
</ul>
<div class="tip">Canva có công cụ <strong>Color Palette Generator</strong>: upload ảnh → Canva tự tạo bảng màu phù hợp.</div>`
        },
        {
            title: "Bố cục và Visual Hierarchy",
            content: `<strong>Nguyên tắc bố cục cho báo cáo dễ đọc:</strong>
<h4>5 nguyên tắc vàng</h4>
<ol>
<li><strong>Hierarchy:</strong> Phân cấp rõ ràng Heading → Subheading → Body.</li>
<li><strong>Alignment:</strong> Canh lề thống nhất (trái hoặc giữa).</li>
<li><strong>White Space:</strong> Để trống ít nhất 20% trang, đừng nhồi nhét.</li>
<li><strong>Consistency:</strong> Giữ nguyên margin, font, màu xuyên suốt.</li>
<li><strong>Contrast:</strong> Đảm bảo text đủ tương phản với nền.</li>
</ol>
<div class="warning">Lỗi phổ biến nhất: <strong>nhồi quá nhiều nội dung vào 1 trang</strong>. Hãy chia ra nhiều trang!</div>`
        },
        {
            title: "Sử dụng màu trong Canva",
            content: `<strong>Các cách chọn màu trên Canva:</strong>
<ul>
<li><strong>Document Colors:</strong> Canva tự nhận diện màu đang dùng trong file.</li>
<li><strong>Brand Colors:</strong> Màu thương hiệu đã lưu (Pro).</li>
<li><strong>Default Palette:</strong> Bảng màu có sẵn.</li>
<li><strong>Custom Color:</strong> Nhập mã HEX (<code>#00C4CC</code>) hoặc chọn trên color picker.</li>
<li><strong>Eyedropper:</strong> Hút màu từ ảnh hoặc đối tượng khác.</li>
</ul>
<div class="tip">Dùng <strong>Eyedropper</strong> để lấy màu từ logo công ty, đảm bảo đồng bộ thương hiệu.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Tạo bảng màu báo cáo",
            content: `<ol>
<li>Upload logo công ty (hoặc dùng ảnh bất kỳ).</li>
<li>Dùng <strong>Eyedropper</strong> hút 3 màu chính từ logo.</li>
<li>Tạo 1 trang với 3 ô vuông hiển thị 3 màu + mã HEX.</li>
<li>Áp dụng bảng màu này cho heading, background, accent.</li>
<li>Tạo 2 phiên bản: nền sáng và nền tối.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Cải thiện bố cục",
            content: `<strong>Thiết kế lại trang báo cáo "xấu":</strong>
<ul>
<li>Tạo 1 trang A4 cố tình nhồi nhét nhiều text, ảnh, không canh lề.</li>
<li>Duplicate trang đó.</li>
<li>Áp dụng 5 nguyên tắc bố cục để cải thiện trang duplicate.</li>
<li>So sánh trước và sau.</li>
</ul>`,
            type: "exercise"
        }
    ],
    quiz: [
        {
            question: "Mô hình phối màu nào dùng các sắc độ của 1 màu?",
            options: ["Complementary", "Monochromatic", "Triadic", "Analogous"],
            answer: 1,
            explanation: "Monochromatic dùng các shade (sắc độ) của một màu duy nhất."
        },
        {
            question: "Nên để trống bao nhiêu % trang trong thiết kế báo cáo?",
            options: ["5%", "10%", "Ít nhất 20%", "50%"],
            answer: 2,
            explanation: "Ít nhất 20% white space giúp mắt nghỉ ngơi và nội dung dễ đọc hơn."
        },
        {
            question: "Công cụ Eyedropper trong Canva dùng để?",
            options: ["Xóa nền ảnh", "Hút màu từ đối tượng", "Tạo gradient", "Lọc ảnh"],
            answer: 1,
            explanation: "Eyedropper cho phép hút/chọn màu trực tiếp từ ảnh hoặc đối tượng trên canvas."
        }
    ]
};
