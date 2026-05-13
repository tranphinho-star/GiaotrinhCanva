const chapter11 = {
    id: 11,
    title: "Cộng tác nhóm & Chia sẻ",
    theory: [
        {
            title: "Mời thành viên cộng tác",
            content: `<strong>Canva cho phép nhiều người cùng chỉnh sửa real-time:</strong>
<h4>Các cấp quyền</h4>
<table>
<tr><th>Quyền</th><th>Khả năng</th></tr>
<tr><td><strong>Owner</strong></td><td>Toàn quyền: sửa, xóa, chia sẻ, chuyển quyền</td></tr>
<tr><td><strong>Can edit</strong></td><td>Chỉnh sửa nội dung, không xóa file</td></tr>
<tr><td><strong>Can comment</strong></td><td>Chỉ xem và để lại nhận xét</td></tr>
<tr><td><strong>Can view</strong></td><td>Chỉ xem, không tương tác</td></tr>
</table>
<h4>Cách mời</h4>
<ol>
<li>Nhấn <strong>Share</strong> (góc trên phải).</li>
<li>Nhập email → chọn quyền → gửi lời mời.</li>
<li>Hoặc tạo <strong>link chia sẻ</strong> với quyền tương ứng.</li>
</ol>
<div class="tip">Dùng quyền <strong>"Can comment"</strong> khi gửi báo cáo cho sếp review.</div>`
        },
        {
            title: "Comment & Review workflow",
            content: `<strong>Quy trình review báo cáo trên Canva:</strong>
<ul>
<li><strong>Thêm comment:</strong> Click vào vị trí → nhấn biểu tượng 💬 → viết nhận xét.</li>
<li><strong>Tag người:</strong> Gõ <code>@tên</code> để tag đồng nghiệp trong comment.</li>
<li><strong>Resolve:</strong> Đánh dấu comment đã giải quyết.</li>
<li><strong>React:</strong> Like/emoji cho comment.</li>
</ul>
<h4>Workflow đề xuất</h4>
<ol>
<li>Người tạo hoàn thành bản nháp.</li>
<li>Chia sẻ với quyền <strong>Can comment</strong> cho reviewer.</li>
<li>Reviewer để lại nhận xét tại các vị trí cần sửa.</li>
<li>Người tạo sửa → <strong>Resolve</strong> từng comment.</li>
<li>Sau khi tất cả resolved → xuất bản cuối.</li>
</ol>`
        },
        {
            title: "Chia sẻ & Nhúng",
            content: `<strong>Các cách chia sẻ thiết kế Canva:</strong>
<table>
<tr><th>Cách</th><th>Mô tả</th></tr>
<tr><td><strong>Link</strong></td><td>Chia sẻ link xem/chỉnh sửa</td></tr>
<tr><td><strong>Download</strong></td><td>Tải về PDF, PNG, JPG...</td></tr>
<tr><td><strong>Email</strong></td><td>Gửi trực tiếp qua email</td></tr>
<tr><td><strong>Social</strong></td><td>Đăng lên Facebook, LinkedIn...</td></tr>
<tr><td><strong>Embed</strong></td><td>Nhúng vào website bằng iframe</td></tr>
<tr><td><strong>Present</strong></td><td>Trình chiếu online</td></tr>
</table>
<div class="info">Link chia sẻ có thể đặt <strong>mật khẩu</strong> cho tài liệu mật (Pro).</div>`
        }
    ],
    exercises: [
        {
            title: "Thực hành: Cộng tác báo cáo",
            content: `<ol>
<li>Tạo 1 báo cáo 3 trang.</li>
<li>Chia sẻ với 1 đồng nghiệp quyền <strong>Can comment</strong>.</li>
<li>Nhờ họ để lại 3 comment.</li>
<li>Sửa theo nhận xét và <strong>Resolve</strong> từng comment.</li>
<li>Xuất PDF và gửi bản cuối.</li>
</ol>`,
            type: "practice"
        }
    ],
    quiz: [
        {
            question: "Quyền nào phù hợp khi gửi báo cáo cho sếp review?",
            options: ["Can edit", "Can comment", "Can view", "Owner"],
            answer: 1,
            explanation: "Can comment cho phép sếp để lại nhận xét mà không vô tình sửa nội dung."
        },
        {
            question: "Cách tag đồng nghiệp trong comment Canva?",
            options: ["#tên", "@tên", "/tên", "!tên"],
            answer: 1,
            explanation: "Dùng @tên để tag và gửi thông báo cho đồng nghiệp trong comment."
        },
        {
            question: "Canva có hỗ trợ nhúng thiết kế vào website không?",
            options: ["Không", "Có, bằng iframe/embed", "Chỉ gói Teams", "Chỉ Presentation"],
            answer: 1,
            explanation: "Canva hỗ trợ embed/nhúng bằng iframe cho mọi loại thiết kế."
        }
    ]
};
