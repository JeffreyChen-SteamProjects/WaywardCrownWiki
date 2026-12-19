---
title: "Phát triển Plugin"
description: "Vì sao chưa thấy thay đổi?"
---

## Vì sao chưa thấy thay đổi?

**Dự án địa phương** → **Xác thực nội dung** → **Chơi thử**

<nav class="guide-links" data-search="Tìm kiếm" aria-label="Đọc tiếp">

[Hướng dẫn cho người sáng tạo](creator-tutorial.md)  ·  [Quốc tế hóa](i18n.md)  ·  [Trình chỉnh sửa bản đồ và chiến dịch](editors.md)

</nav>

Thay đổi có hiệu lực từ ván chơi tiếp theo. Phiên hiện tại vẫn giữ nguyên nội dung đã nạp.

Các định nghĩa mới sử dụng ID được đặt tên và mẫu hành vi tích hợp. Phần ghi đè giữ ID tích hợp và ảnh hưởng đến nội dung hiện có.

## Tạo và chơi thử

Mở Creator / Workshop từ menu chính hoặc trình quản lý bản đồ/plugin. Tạo bản đồ, chiến dịch hai màn, plugin hoặc hướng dẫn boss cùng plugin liên kết; chỉnh sửa, lưu, kiểm tra và chơi thử ngoại tuyến. Quản lý dự án cục bộ, đăng ký, tác phẩm đã đăng, tìm kiếm và tác vụ. Mẫu «Nhiệm vụ vương quốc» tạo một chiến dịch kingdom một màn có tóm tắt, lệnh treo thưởng, các đợt và một trùm có tên. Nhập tệp ZIP, tệp bản đồ hoặc thư mục dự án bằng nút «Nhập nội dung» hoặc thả vào không gian làm việc; «Xuất…» ghi ra ZIP hoặc thư mục, còn «Mở thư mục» cho thấy các tệp của dự án. Cả hai đều hỏi thư mục (thư mục lần trước được đề xuất lại), tên đã có ở đó sẽ thành name-2, name-3…, và không bao giờ ghi vào nội dung Steam tải về. Mỗi dự án được liệt kê kèm ảnh xem trước, loại, phiên bản, tác giả, việc trò chơi này có tải được hay không và kết quả lần kiểm tra cuối; mỗi danh sách có ô tìm kiếm và bộ lọc loại, cho biết vì sao danh sách trống, còn phần chi tiết của dự án được chọn nêu giấy phép, phiên bản trò chơi, yêu cầu và thư mục. «Dự án mới» liệt kê các mẫu cùng thứ mỗi mẫu tạo ra và cho thấy dự án sẽ nằm ở đâu trước khi ghi bất cứ thứ gì. Bước kiểm tra cảnh báo các thành trì, rương và trùm đặt sẵn mà anh hùng không thể đi tới từ lâu đài (là lỗi khi điều kiện thắng cần chúng) và giới hạn một bản đồ ở 64 thành trì, 256 rương và 32 trùm đặt sẵn; nhấp đúp vào một vấn đề nằm trên ô bản đồ sẽ mở trình biên tập tại đó. Trình chỉnh sửa bản đồ và chiến dịch mở trong một cửa sổ riêng chỉ tải các phụ thuộc của dự án, nên nội dung người chơi đã cài không xuất hiện cũng không gây cản trở; nó lưu thẳng vào dự án. Kiểm tra, xuất, chơi thử và đăng sẽ chờ khi dự án còn thay đổi chưa lưu trong một trình biên tập mở từ không gian làm việc: chúng dùng các tệp đã lưu. Trong trình biên tập plugin, các giai đoạn của trùm là một bảng (lượng máu khi mỗi giai đoạn bắt đầu, kỹ năng của nó), và số lượng, giới hạn, cảnh báo của kỹ năng có ô riêng. Trình biên tập plugin giữ một bản nháp phần việc chưa lưu ngay sau mỗi lần sửa, đặt cạnh tệp cài đặt và bên ngoài dự án; mở lại dự án sau sự cố sẽ đề nghị khôi phục. Trong trình biên tập plugin, «Nhân bản» sao chép một định nghĩa với ID mới, định nghĩa được định nghĩa khác nhắc tới không xóa được cho tới khi gỡ chỗ dùng đó, và «Sao chép từ trò chơi…» thêm một bản sao đầy đủ của một nhân vật trong trò chơi với chính ID của nó, thay thế bản gốc ở nơi được dùng mà không đụng tới tệp của trò chơi. Lớp nhân vật, kẻ địch, công trình, thành lũy và nghiên cứu có biểu mẫu thuộc tính (khoảng chỉ số và mức tăng, vàng rơi, giá, lớp mà công trình chiêu mộ, kẻ mà thành lũy phái ra, đối tượng của nghiên cứu); giá trị lấy từ định nghĩa gốc hiện màu xám, giá trị vượt giới hạn của trò chơi hoặc nêu ID không tồn tại được đánh dấu ngay; phụ thuộc được sửa trong một bảng. Thẻ Tài nguyên nhận tệp được thả vào, cho thấy vùng nhìn thấy của mỗi hình so với giới hạn kích thước và bộ nhớ của trò chơi, xem trước dạng địa hình hoặc biểu tượng, lưu một dòng nguồn và ghi công, liệt kê và chỉ định định nghĩa nào dùng nó, đổi tên tệp cùng mọi chỗ dùng, không gỡ tệp còn được dùng và trỏ lại các trường nhắc tới tệp không tồn tại. Một lượt chơi thử mở đầu bằng danh sách những gì đã nạp (từng plugin theo thứ tự nạp cùng các định nghĩa thêm hoặc thay thế, và plugin bị bỏ qua kèm lý do); không gian làm việc hiện cùng danh sách và đưa định nghĩa bị bỏ qua của plugin đang thử vào danh sách vấn đề, nơi mở một vấn đề trong bảng định nghĩa sẽ dẫn tới định nghĩa đó trong trình biên tập plugin.

Nhập một thư mục hoặc tệp ZIP, hay tạo một bản sao có thể chỉnh sửa, sẽ cho bản sao một ID dự án riêng, đổi tên các tham chiếu của chính nó cho khớp, giữ tác giả, nguồn và giấy phép, và không nhận cập nhật từ vật phẩm Workshop của bản gốc. Bản gốc Steam chỉ đọc. Đường dẫn tệp, giới hạn tệp, danh sách và vòng lặp kích hoạt đều được kiểm tra. Giấy phép trống không cho phép phân phối lại. Khi xuất bản một bản sao, phần xem lại cho thấy nguồn gốc (dự án, phiên bản, tác giả và trang vật phẩm của bản gốc) cùng điều kiện của tác giả gốc, và chỉ gửi được sau khi bạn xác nhận giữ ghi công và tuân theo điều kiện, hoặc khi bản gốc không có giấy phép, rằng bạn đã được tác giả cho phép; giấy phép không được nêu luôn được hiểu là không cho phép chia sẻ. Bản sao ghi rõ bản gốc trong phần chi tiết và báo khi bản gốc đã đăng ký được cập nhật, còn chú thích của Tạo bản sao có thể chỉnh sửa cục bộ, Xuất… và Hủy đăng ký cho biết mỗi nút làm gì.

Đăng tải cần Steam: chuẩn bị trang và ảnh, xem lại ảnh chụp cố định của các tệp rồi xác nhận gửi. Tác vụ tiếp tục khi đóng cửa sổ; có thể hủy bước chuẩn bị. Kết quả đã gửi/không rõ cần kiểm tra hoặc đồng bộ lại trước khi thử lại. Một bản xuất bản thuộc về một tài khoản Steam, một ứng dụng và một dự án. Ảnh nhỏ hơn 1 MiB. Đăng plugin cần thiết trước rồi xác nhận ID tác phẩm cùng ứng dụng khi xem lại bản đồ/chiến dịch. Trình đăng lưu nội dung trang theo từng ngôn ngữ và thông tin chi tiết của vật phẩm, cắt ảnh chính thành hình vuông, sắp xếp/xóa tối đa tám ảnh bổ sung. Tác phẩm đã đăng có thể chỉ cập nhật trang và phụ thuộc mà không gửi lại nội dung; ảnh cũng nằm trong ảnh chụp được duyệt. Trình hướng dẫn có thể tạo ảnh xem trước chính từ chính dự án (địa hình bản đồ cùng lâu đài, thành lũy và rương, các màn đầu của chiến dịch, hình ảnh riêng của plugin, kèm tiêu đề), cho thấy ảnh xem trước đúng như khi tải lên cùng kích thước, vẽ chú thích tùy chọn ở cuối mỗi ảnh chụp và báo những hình bản nháp nhắc tới đã mất. Ba bước (trang, phụ thuộc và phiên bản, duyệt) được đi qua bằng Quay lại và Tiếp (Alt+Trái, Alt+Phải); khi có vấn đề, trình hướng dẫn đưa tới bước đó và viền ô cho tới khi được sửa, còn phần duyệt đếm số tệp thêm, đổi và gỡ kể từ lần đăng trước. Một tác vụ thất bại cho biết loại sự cố (quyền, thỏa thuận Workshop, dung lượng, Steam bận, hết thời gian, Steam ngoại tuyến, kiểm tra, không rõ kết quả, gián đoạn), bước tiếp theo và một mã như WS-PERM-R15 không chứa tài khoản, mục hay tên tệp. Chọn một mục của bạn trong Bài đăng của tôi sẽ hiện chế độ hiển thị, phiên bản, thời điểm tạo và cập nhật, kích thước, dự án cục bộ được liên kết và một danh sách những gì bản cập nhật từ dự án đó sẽ thay đổi: trường của trang, tệp và mục bắt buộc. Chọn một mục trong trình duyệt sẽ hiện mô tả của nó (hoặc cho biết Steam không cung cấp) và hai phần tách riêng: những gì Steam cho biết (loại, mục bắt buộc, các nhánh game tác giả cho phép, phiên bản được ghi lúc xuất bản, thời điểm cập nhật, kích thước, lượt bình chọn) và, sau khi Steam cài đặt, những gì thông tin dự án của chính mục đó cho biết (dự án và phiên bản, bản dựng này có chạy được các phiên bản game được yêu cầu không, các dự án cần có, những gì nó có thể thay đổi). Thông tin Steam không cung cấp sẽ không được tự điền. Một mục đã đăng ký chỉ được dùng sau khi Steam cài đặt xong và nó vượt qua kiểm tra: game này đọc được thông tin dự án của nó và mọi dự án nó cần đều được cài ở phiên bản được chấp nhận, không có vòng phụ thuộc (nếu hai mục cùng cung cấp một dự án thì plugin của bạn được giữ, nếu không thì mục cũ nhất). Mục Steam đang cập nhật vẫn được dùng ở phiên bản đã cài. Thẻ Đăng ký liệt kê trạng thái của mọi mục đã đăng ký (chờ Steam, đang tải kèm số byte, chờ kiểm tra, dùng được, thiếu thứ nó cần, hoặc thất bại và lý do), và trình duyệt cũng hiện như vậy cho mục đang chọn; lần tải Steam không hoàn tất được, chẳng hạn khi đĩa đầy, sẽ không được yêu cầu lại cho đến khi bạn bấm Thử tải lại. Trước khi tải một bản lưu, game kiểm tra nội dung lúc lưu: nếu một dự án đã dùng được cập nhật, bị tắt, bị hủy đăng ký hoặc không dùng được, hay có nội dung khác đang bật, game nêu từng cái và sau khi hỏi sẽ tải bản lưu từ bản sao được giữ lại, hoặc cho biết vì sao không tải được (không có bản sao dùng được, bản cập nhật game, tài khoản hoặc ứng dụng Steam khác, Steam không chạy) và cách khắc phục; tệp lưu và ván đang chơi giữ nguyên. Nút Nội dung được giữ lại… trong thẻ Đăng ký liệt kê các bản sao đó cùng các bản lưu dựa vào chúng, kiểm tra và xóa các bản không dùng; bản sao có bản lưu dựa vào chỉ bị xóa sau khi xác nhận có nêu tên các bản lưu, còn bản ván đang chơi dùng thì không bao giờ bị xóa. Phần chi tiết của vật phẩm và dự án cũng nêu phiên bản của game này và nhánh Steam của nó, còn nút Mở trang vật phẩm trong thẻ Đăng ký cho xem vật phẩm không dùng được; khi Steam chuyển game sang nhánh khác lúc đang chạy, một thông báo cho biết và không có gì tự khởi động lại. Thẻ của một trang là loại của nó cộng bất kỳ thẻ nào trong Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art; bước trang liệt kê các ngôn ngữ đã viết trang (ngôn ngữ Steam khác sẽ thấy trang mặc định), và với vật phẩm đã xuất bản, Nhập trang từ Steam… so sánh trang trên Steam với bản nháp từng ô và chỉ lấy các ô bạn đánh dấu. Khi không có Steam, các mục đã đăng ký không được tải và bản sao được giữ lại không được dùng, vì cả hai thuộc về một tài khoản và ứng dụng Steam (bản Demo và bản đầy đủ là hai ứng dụng, mỗi bên có mục, bản nháp và hồ sơ nội dung riêng); bản lưu cần chúng sẽ cho biết, còn việc tạo, kiểm tra, chơi thử, xuất và nhập dự án của bạn đều làm được ngoại tuyến. Khi chạy thử, game đo thời gian tick, bộ nhớ và atlas sprite, rồi không gian làm việc thêm chúng vào báo cáo chạy thử với mức ổn, nên theo dõi hoặc quá nặng kèm cách cải thiện; khi tải lên thất bại vì nội dung hoặc hạn mức, phần giải thích nêu giới hạn của Steam, còn khi hoàn tất sẽ nhắc bạn đăng ký và kiểm tra nó tải được, vì xuất bản không kiểm tra điều đó. Một lượt tải lên chỉ bị bỏ khi năm phút không có tiến triển, còn tác vụ đã xong hoặc đã hủy sẽ rời danh sách sau một tuần; các phiên chơi thử không trò chơi nào đang dùng sẽ bị xóa khi phiên mới bắt đầu, nhấn Enter trên một dự án cục bộ sẽ mở trình chỉnh sửa, và các cửa sổ này vừa màn hình 1280 × 720 ở mọi ngôn ngữ.

## Ví dụ

Trình sửa plugin tự ghi các tệp của plugin cho bạn. Chế độ **Nâng cao** của nó hiện mỗi định nghĩa dưới dạng văn bản, ví dụ một slime của riêng bạn có nhiều máu hơn, dựa trên slime của trò chơi:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

một kỹ năng đánh trúng mọi thứ trong vòng 5 ô:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

và một trùm có tên dựa trên slime đó, bắt đầu dùng kỹ năng khi còn một nửa máu:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Một bản đồ đặt trùm đó làm một cuộc chạm trán có tên và thắng bằng *Đánh bại một trùm có tên*; ở mục **Phụ thuộc**, bản đồ yêu cầu plugin theo ID dự án của nó và một khoảng phiên bản như `>=1.0.0, <2.0.0`.

## Định nghĩa và phụ thuộc

Plugin có phiên bản thêm lớp, kẻ địch, công trình và cứ điểm độc lập theo không gian tên bằng mẫu hành vi tích hợp, cùng kỹ năng, nghiên cứu, sự kiện, boss có tên, tài nguyên và ngôn ngữ. ID mới có dạng `namespace:name`; giữ một ID có sẵn sẽ ghi đè nội dung của chính trò chơi. Các tệp của trò chơi không bao giờ bị thay đổi. Gói ngoại hình thay hình nhân vật hoặc địa hình mà không đổi giá trị trò chơi. Công trình của người chơi có thể mang một hiệu ứng: một kỹ năng tấn công, hồi máu, khiên hoặc trạng thái mà nó dùng theo chu kỳ cố định lên kẻ địch hoặc anh hùng trong tầm khi đạt một cấp nhất định. Gói chỉ khai báo năng lực assets và languages chỉ được chứa skin và ngôn ngữ, còn hình ảnh hay âm thanh mà trò chơi không dùng được sẽ giữ nguyên bản có sẵn.

Để chỉ đổi vài con số của một lớp anh hùng, quái vật hay trùm có tên mà trò chơi hoặc một plugin bắt buộc đã có, hãy giữ ID của nó và đánh dấu mục bằng `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`. Chỉ những con số đã ghi thay đổi (chỉ số và khoảng của chúng, thiên hướng, phần thưởng và kháng); tên, hình và kỹ năng giữ nguyên. Điều chỉnh từ nhiều plugin áp dụng theo thứ tự tải, và dự án khai báo khả năng overrides.

Mỗi dự án ghi ID dự án, tác giả, phiên bản, các phiên bản trò chơi được hỗ trợ, tài nguyên và phụ thuộc. Nội dung được tải theo một thứ tự cố định đi theo các phụ thuộc; một phụ thuộc thiếu hoặc xung đột, hay một vòng lặp phụ thuộc, sẽ chặn việc tải. Dự án cũ giữ định dạng và thứ tự cũ. Hồ sơ cho xem trước ghi đè và áp dụng ở trò chơi tiếp theo. Hồ sơ nội dung liệt kê các plugin đã chọn theo thứ tự tải, mỗi plugin kèm nguồn và phiên bản đã cài, phiên bản ván đang chơi dùng và phiên bản chọn cho lần tới; Lên và Xuống chỉ đổi thứ tự khi phụ thuộc cho phép, và thứ tự áp dụng cho lần tải tới trong cùng tài khoản và ứng dụng Steam. Trước khi thay đổi bất cứ gì, hồ sơ liệt kê những gì áp dụng sẽ bật hoặc tắt, cùng các bản đồ, chiến dịch, plugin và bản lưu dùng plugin bị tắt; nhấp đúp vào một vấn đề sẽ tìm plugin của nó, bản đồ hoặc chiến dịch có thể gợi ý plugin cần thiết, và mục đã đăng ký không có ở đây (như bản sao plugin của bạn) cho biết lý do.

## Tài nguyên và giới hạn

| Mục | Tài nguyên và giới hạn |
|---|---|
| Kỹ năng | tấn công, hồi máu, khiên, trạng thái, triệu hồi |
| Cây kỹ năng của một lớp | kỹ năng bị động, bao nhiêu cũng được và nhiều kỹ năng cùng một cấp; mỗi kỹ năng học được ở cấp của nó khi anh hùng đã có các kỹ năng nó yêu cầu (kỹ năng của cùng lớp, không bao giờ tạo vòng) |
| Kỹ năng chủ động của một lớp | các nút của cùng cây: một kỹ năng đầu tiên (gốc) và tối đa 12 kỹ năng mọc từ cây. Mỗi cái là một kỹ năng của plugin (không bao giờ là triệu hồi), học được ở cấp của nó khi anh hùng đã có mọi kỹ năng nó yêu cầu (tối đa 8 kỹ năng của lớp, bị động hay chủ động; kỹ năng đầu tiên thì không có), và mỗi cái chờ thời gian hồi riêng. Không có kỹ năng chủ động đầu tiên thì lớp giữ kỹ năng của lớp gốc |
| Kỹ năng riêng của một quái vật | tối đa 4 kỹ năng một quái vật thường dùng (tấn công, hồi máu, khiên, trạng thái hoặc triệu hồi; mỗi cái có thời gian hồi riêng, chỉ khi có anh hùng trong tầm nhìn, trừ hồi máu; kỹ năng có cảnh báo được đánh dấu trên mặt đất trước), và một kỹ năng trạng thái mà đòn đánh và phát bắn của nó để lại trên anh hùng trúng đòn. Trùm có tên dùng kỹ năng theo các giai đoạn của nó |
| Hiệu ứng của một công trình | một kỹ năng tấn công, hồi máu, khiên hoặc trạng thái (không bao giờ triệu hồi), dùng mỗi 2 giây đến 12 phút từ cấp công trình 1–3; trạng thái không cộng dồn |
| Nghiên cứu | thay đổi một chỉ số |
| Con đường của lâu đài | các công trình của con đường (của trò chơi hoặc của chính plugin), hiệu ứng của nó và những gì nó thêm ở lâu đài cấp 3, theo tên mà các con đường của trò chơi dùng, cùng không có hoặc từ hai chuyên môn trở lên. Con đường mang ID của một con đường có sẵn sẽ thay thế hẳn con đường đó; một ID mới thêm một con đường, xếp sau các con đường của trò chơi và có ở mọi nơi có con đường. Văn bản của nó được viết trong trình sửa plugin bằng từng ngôn ngữ của plugin. Vương quốc có con đường không còn được tải sẽ chơi như chưa chọn con đường nào, và bản lưu vẫn giữ lựa chọn |
| Sự kiện | vàng, đợt kẻ địch, tăng chỉ số |
| Trùm | 1–8 giai đoạn; chỉ số riêng tùy chọn (máu, tấn công, phòng thủ); tên có thể là một khóa ngôn ngữ |
| Diện mạo | địa hình, lớp anh hùng, quái vật, công trình, căn cứ kẻ thù; chỉ ngoại hình |
| Hình và âm thanh theo loại | lớp anh hùng và quái vật: một bảng hoạt ảnh hoặc một sprite, và một âm thanh; công trình: một sprite và một biểu tượng; căn cứ kẻ thù: một sprite; kỹ năng: một hiệu ứng; diện mạo địa hình: một sprite (vẽ đục); diện mạo của một đơn vị hoặc công trình: như thứ nó khoác lên; mọi thứ khác không được dùng và có cảnh báo |
| Hình và âm thanh của plugin | 256 MiB ảnh đã giải mã (rộng × cao × 4) cho mọi gói đang bật, mỗi tệp tính một lần, vượt quá thì giữ hình có sẵn; 64 MiB âm thanh plugin trong bộ nhớ |
| Gói chỉ có hình và ngôn ngữ | chỉ diện mạo và ngôn ngữ; các định nghĩa khác bị từ chối |
| Bảng hoạt ảnh | PNG: 24 cột × 5 hàng |
| Sprite, biểu tượng, hiệu ứng kỹ năng | PNG; 8192 px mỗi cạnh, 16 triệu điểm ảnh |
| Âm thanh | WAV; mono hoặc stereo, tối đa 30 giây |
| Điểm neo | 0–1 theo chiều ngang, 0–1 theo chiều dọc |
| Khung hiệu ứng | 1–64 |
| Ảnh xem trước | dưới 1 MiB |
| Dự án di động | tối đa 2048 tệp, tổng 64 MiB, 16 MiB mỗi tệp |
| Bản đồ | tối đa 2048 ô mỗi cạnh |
| Chiến dịch | tối đa 127 bản đồ màn chơi |
| Đợt quân của một trình kích hoạt | 1–32 kẻ địch, tiến về lâu đài hoặc con đường |
| Vùng đất được hé lộ bởi một trình kích hoạt | bán kính 1–40 ô |
| Lệnh treo thưởng của một trình kích hoạt | phần thưởng 1–99999 vàng, thời hạn 0–6000 tick (20 phút) |
| Tầm khám phá của một lớp | 10–400 ô |
| Ngưỡng rút lui của một lớp | 15%–50% máu |
| Thiên hướng của một lớp (khám phá, săn, trộm, hỗ trợ, từng loại cờ và việc vặt) | 0–3 |

## Tương thích với phiên bản trò chơi

**Phiên bản trò chơi được hỗ trợ** giới hạn những bản phát hành của trò chơi mà một dự án chấp nhận. `*` chấp nhận mọi bản, kể cả dự án cũ. Một khoảng cụ thể chỉ được chấp nhận bởi một bản phát hành của trò chơi có nêu phiên bản của nó và khớp với khoảng đó; nếu không, việc kiểm tra, tải và xuất bản sẽ bị từ chối. Hiện tại hãy dùng `*`: trò chơi chưa nêu phiên bản phát hành nào để một khoảng có thể khớp. Phiên bản riêng của một dự án và tên nhánh Steam không phải là phiên bản của trò chơi.

## Đọc tiếp

- [Làm sao để thử nhiệm vụ đầu tiên?](creator-tutorial.md)
- [Làm sao để đổi ngôn ngữ?](i18n.md)
- [Làm sao để tạo bản đồ chơi được?](editors.md)
- [Wayward Crown](../index.md)
