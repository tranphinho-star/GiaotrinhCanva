const chapter9 = {
    id: 9,
    title: "Tạo Thuyết trình (Presentation)",
    theory: [
        {
            title: "Tạo Slide Deck từ Template",
            content: `<strong>Canva là công cụ tạo thuyết trình mạnh mẽ:</strong>
<h4>Bắt đầu</h4>
<ol>
<li>Trang chủ → <code>Presentation</code> (1920×1080px).</li>
<li>Chọn template theo chủ đề: Business, Education, Creative...</li>
<li>Mỗi template có <strong>20-30 slide layout</strong> khác nhau.</li>
</ol>
<h4>Các loại slide thường dùng</h4>
<table>
<tr><th>Loại</th><th>Dùng cho</th></tr>
<tr><td><strong>Title Slide</strong></td><td>Trang bìa, section divider</td></tr>
<tr><td><strong>Content + Image</strong></td><td>Text bên trái, ảnh bên phải</td></tr>
<tr><td><strong>Stats/Numbers</strong></td><td>Hiển thị KPI, số liệu</td></tr>
<tr><td><strong>Comparison</strong></td><td>So sánh 2-3 phương án</td></tr>
<tr><td><strong>Timeline</strong></td><td>Lộ trình, kế hoạch</td></tr>
<tr><td><strong>Thank You</strong></td><td>Trang cuối, liên hệ</td></tr>
</table>`
        },
        {
            title: "Animation & Transition",
            content: `<strong>Hiệu ứng chuyển động trong Canva Presentation:</strong>
<h4>Page Transitions</h4>
<ul>
<li><strong>Dissolve:</strong> Mờ dần chuyển trang (chuyên nghiệp nhất).</li>
<li><strong>Slide:</strong> Trượt sang trái/phải.</li>
<li><strong>Pop:</strong> Phóng to từ giữa.</li>
<li><strong>None:</strong> Chuyển trang tức thì.</li>
</ul>
<h4>Element Animation</h4>
<ul>
<li><strong>Fade:</strong> Hiện dần từ từ.</li>
<li><strong>Rise:</strong> Nổi lên từ dưới.</li>
<li><strong>Pan:</strong> Di chuyển ngang.</li>
<li><strong>Breathe:</strong> Phóng to nhẹ rồi thu lại.</li>
</ul>
<div class="warning">Trong thuyết trình báo cáo: <strong>chỉ dùng Dissolve + Fade</strong>. Tránh hiệu ứng quá phức tạp.</div>`
        },
        {
            title: "Presenter View & Ghi hình",
            content: `<strong>Trình bày chuyên nghiệp với Presenter View:</strong>
<ul>
<li><strong>Presenter View:</strong> Bạn thấy notes + slide tiếp theo, khán giả chỉ thấy slide hiện tại.</li>
<li><strong>Speaker Notes:</strong> Viết ghi chú cho mỗi slide ở panel bên dưới.</li>
<li><strong>Timer:</strong> Đồng hồ đếm thời gian trình bày.</li>
<li><strong>Record:</strong> Ghi hình webcam + giọng nói kèm slide.</li>
<li><strong>Remote Control:</strong> Dùng điện thoại điều khiển slide từ xa.</li>
</ul>
<div class="tip">Dùng <strong>Record</strong> để tạo video thuyết trình gửi cho đồng nghiệp không tham dự họp.</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Thuyết trình 10 slide",
            content: `<ol>
<li>Chọn template <code>Business Presentation</code>.</li>
<li>Tạo 10 slide: Title, Agenda, 6 content slides, Summary, Thank You.</li>
<li>Thêm animation <strong>Fade</strong> cho text, <strong>Dissolve</strong> cho transition.</li>
<li>Viết Speaker Notes cho 3 slide chính.</li>
<li>Thử Presenter View.</li>
</ol>`,
            type: "practice"
        },
        {
            title: "Bài tập: Ghi hình thuyết trình",
            content: `<ul>
<li>Tạo 5 slide tóm tắt báo cáo tuần.</li>
<li>Dùng tính năng <strong>Record</strong> để ghi hình thuyết trình.</li>
<li>Thời lượng: 3-5 phút.</li>
<li>Chia sẻ link video cho đồng nghiệp.</li>
</ul>`,
            type: "real"
        }
    ],
    quiz: [
        {
            question: "Transition nào chuyên nghiệp nhất cho báo cáo?",
            options: ["Pop", "Dissolve", "Tumble", "Match & Move"],
            answer: 1,
            explanation: "Dissolve (mờ dần) tạo cảm giác mượt mà, chuyên nghiệp, không gây phân tâm."
        },
        {
            question: "Presenter View cho phép người thuyết trình thấy gì?",
            options: ["Chỉ slide hiện tại", "Notes + slide tiếp theo", "Chỉ notes", "Video webcam"],
            answer: 1,
            explanation: "Presenter View hiển thị speaker notes và preview slide tiếp theo cho người trình bày."
        },
        {
            question: "Kích thước mặc định của Canva Presentation là?",
            options: ["1080×1080px", "1920×1080px", "1280×720px", "3840×2160px"],
            answer: 1,
            explanation: "Canva Presentation mặc định là 1920×1080px (Full HD, tỷ lệ 16:9)."
        }
    ]
};
