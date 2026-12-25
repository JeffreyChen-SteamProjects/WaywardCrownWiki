---
title: "Hướng dẫn cho người sáng tạo"
description: "Làm sao để thử nhiệm vụ đầu tiên?"
---

## Làm sao để thử nhiệm vụ đầu tiên?

Sao chép một mẫu và chỉ giữ một điều kiện thắng. Thử làm một việc không phải để thắng, rồi hoàn thành mục tiêu. Nếu chỉ lần thứ hai mới thắng, hãy thêm một đợt địch nữa.

<nav class="guide-links" data-search="Tìm kiếm" aria-label="Đọc tiếp">

[Trình chỉnh sửa bản đồ và chiến dịch](editors.md)  ·  [Phát triển plugin](plugins.md)  ·  [Bản địa hóa](i18n.md)

</nav>

**Mẫu Frostfang (gói nội dung + bản đồ)** → **Xác thực nội dung** → **Chơi thử**

Bắt đầu trong **Sáng tạo & Steam Workshop** (từ menu chính, trình quản lý bản đồ hoặc trình quản lý plugin). Chỉ khi đăng mới cần Steam.

## Các bước chung

1. **Dự án mới**: chọn mẫu, tên và thư mục. Hộp thoại cho biết dự án sẽ nằm ở đâu.
2. **Chỉnh sửa dự án**: sửa rồi lưu. Kiểm tra, chơi thử và đăng đều dùng tệp đã lưu.
   - Plugin mở trong trình sửa plugin.
   - Bản đồ hoặc chiến dịch mở bằng **Mở Trình chỉnh sửa Bản đồ / Chiến dịch**, trong cửa sổ riêng, chỉ nạp nội dung mà dự án cần.
3. **Xác thực nội dung**: mỗi vấn đề đều ghi nó ở đâu. Nhấp đúp để mở trình sửa ngay chỗ đó.
4. **Chơi thử**: một ván riêng chỉ có dự án này và những gì nó cần. Báo cáo liệt kê những gì đã nạp. Trong lúc chơi, báo cáo còn xếp thời gian tick, bộ nhớ và atlas sprite từ ổn đến quá nặng.
5. **Xuất…**: lưu thành tệp ZIP hoặc thư mục để giữ hoặc chia sẻ. ID dự án không đổi.
6. **Đăng lên Workshop**: mở Steam trước.
   - Lần thử đầu, hãy chọn **Riêng tư**.
   - Nhấn **Kiểm tra và xem lại**, rồi **Gửi và đăng**. Trước đó chưa có gì được gửi lên Steam.
   - Khi đăng, trò chơi không thử nạp nội dung. Hãy tìm mục đó trong **Duyệt Workshop**, nhấn **Đăng ký**, rồi chờ đến khi thẻ **Đăng ký** ghi là dùng được.

## Mẫu Frostfang (một gói nội dung hoàn chỉnh và bản đồ của nó)

- Gói có một lớp anh hùng (Frost Warden), một quái vật (Rime Yeti), hội quán tuyển lớp đó, hang ổ của con quái, hai kỹ năng, một nghiên cứu và một trùm có tên. Mỗi thứ có hình và âm thanh riêng.
- Bản đồ cần có gói này. Hạ trùm là thắng.
- **Dự án mới** cũng có ví dụ hoàn chỉnh cho các loại Workshop khác, tên là **Mẫu:** kèm tên loại. Mỗi ví dụ được sao chép thành dự án của bạn.

1. Mở bản đồ trong trình chỉnh sửa bản đồ và nhấn **Đối tượng…** để xem từng định nghĩa dựa trên thứ nào của trò chơi. Đổi một con số hoặc một cái tên, lưu lại, rồi đặt nó lên bản đồ.
2. Nhấn **Chơi thử**. Nút này lưu bản đồ, rồi cho chơi chỉ với gói đó, không kèm nội dung nào khác của bạn.
3. Đăng gói trước, rồi mới đăng bản đồ. Cửa sổ đăng sẽ gợi ý mục Workshop của gói làm mục bắt buộc.

## Bản đồ

Một bản đồ 32×32 có lâu đài, một rương 100 vàng cách đó hai ô về phía đông, và 500 vàng ban đầu. Mở hết rương là thắng.

1. Trong trình chỉnh sửa bản đồ, vẽ địa hình và đặt công trình, cứ điểm, rương. Rồi lưu lại.
2. **Xác thực nội dung** cảnh báo khi anh hùng không đi được từ lâu đài tới một cứ điểm, rương hoặc trùm.
3. Mỗi lần đăng bản sửa đổi, hãy tăng **Phiên bản dự án**. Bản lưu tạo bằng phiên bản cũ giữ một bản sao của phiên bản đó.

## Chiến dịch

Hai màn, mỗi màn một bản đồ. Cả hai bản đồ có lâu đài và rương giống nhau. Tệp chiến dịch đặt thứ tự màn, cùng tiêu đề, lời truyện và vàng ban đầu của từng màn.

1. Mở bảng chiến dịch trong trình chỉnh sửa bản đồ. Đặt thứ tự màn, điều kiện thắng, lời truyện, những gì mang sang màn sau và trình kích hoạt.
2. **Chơi thử** có thể bắt đầu ở bất kỳ màn nào.
3. Nếu một màn dùng đơn vị của plugin, hãy thêm dự án của plugin đó vào **Phụ thuộc**, kèm khoảng phiên bản như `>=1.0.0, <2.0.0`.

## Nhiệm vụ vương quốc (một màn: tóm tắt, lệnh treo thưởng, các đợt địch, trùm)

Một màn vương quốc có phần tóm tắt, thị trấn, hang ổ, các cờ Khám phá, Tiêu diệt và Phòng thủ của hoàng gia, hai đợt địch được báo trước, một trùm có tên và một mục tiêu tùy chọn. Mở nó trong bảng chiến dịch, rồi làm theo các bước chung.

## Plugin

Mẫu có một lớp anh hùng, một kẻ địch, một công trình tuyển lớp đó, một cứ điểm cử kẻ địch đó đi, một kỹ năng, một nghiên cứu, một sự kiện, một trùm có tên, một ngoại hình ô đất và một tệp ngôn ngữ tiếng Anh. Tất cả dùng không gian tên của chính dự án.

1. Sửa trong thẻ **Đối tượng**.
   - Chọn một loại ở thanh trên. Các định nghĩa hiện với tên và hình như trong trò chơi, mục đang chọn được xem trước.
   - **Mới…** thêm một định nghĩa: chọn nó dựa trên gì và đặt tên.
   - Chọn hoặc nhập hình và âm thanh ngay trong các hàng của định nghĩa.
   - Trong bảng thuộc tính, giá trị màu xám lấy từ định nghĩa gốc. Giá trị vượt giới hạn của trò chơi được đánh dấu ngay.
   - Mỗi ngôn ngữ của plugin có một hàng bên dưới tên. **Thêm ngôn ngữ** thêm một ngôn ngữ cho plugin.
   - Con đường lâu đài có bảng cho hiệu ứng và chuyên môn, và có hàng cho các văn bản khác.
   - **Nâng cao** hiện hàng để thêm bằng ID và JSON của định nghĩa.
2. Kéo tệp ảnh vào thẻ **Tài nguyên**. Mỗi ảnh được so với giới hạn kích thước và bộ nhớ. Ngoại hình ô đất của mẫu dùng `preview.png` làm sprite ví dụ. Bạn thay nó ở đây.
3. Khi cần, hãy ghi đè nội dung của trò chơi.
   - **Sao chép từ trò chơi…** thêm một bản sao đầy đủ của một đơn vị có sẵn và giữ nguyên ID. Bản của bạn thay bản gốc ở mọi nơi dùng nó.
   - Định nghĩa mang ID có sẵn (ví dụ `SLIME` với gốc `SLIME`) sẽ đổi slime của trò chơi khi plugin đang bật.
   - **Hồ sơ nội dung** cho biết bản ghi đè của plugin nào được dùng.
4. Đặt phiên bản. **Phiên bản dự án** là của chính dự án. **Phiên bản trò chơi được hỗ trợ** là khoảng phiên bản trò chơi mà dự án chấp nhận (`*` là phiên bản nào cũng được).

## Hướng dẫn tạo trùm (plugin + chiến dịch hai màn)

Một thư mục có một plugin và một chiến dịch hai màn cần plugin đó. Màn thứ hai thắng khi hạ trùm có tên của plugin.

1. Phần **Phụ thuộc** của chiến dịch ghi dự án và phiên bản của plugin, nên khi chơi thử plugin cũng được nạp.
2. Đăng plugin trước, rồi mới đăng chiến dịch. Cửa sổ đăng sẽ gợi ý mục Workshop của plugin làm mục bắt buộc.
3. Mỗi lần sửa, hãy tăng **Phiên bản dự án** của plugin. Đặt khoảng phiên bản của chiến dịch đủ rộng để chấp nhận nó.

## Dữ liệu di tích tùy chọn

Một bản đồ hoặc một màn chiến dịch có tối đa hai di tích. Đặt chúng trong trình sửa di tích (**Nhánh di tích**).

- Di tích là đài lửa hiệu cổ, mộ phong ấn hoặc trạm thất lạc, đặt lên một công trình đã có trên bản đồ.
- Mỗi di tích có tối đa hai lựa chọn, lấy trong các tùy chọn cố định của nó. Thứ khác đều bị từ chối.
- Tìm thấy di tích không tốn gì và chưa tính giờ.

## Tiếp tế Goblin tùy chọn

Một bản đồ hoặc một màn chiến dịch có thể cho tối đa bốn Trại Goblin của nó xây tiền đồn. Trại nào không chọn thì vẫn tấn công như thường.

Goblin làm những việc sau:

- Một lính vận chuyển và hộ vệ đi bộ tới chỗ xây. Lính vận chuyển tới nơi thì mới bắt đầu xây, và phải có thợ còn sống.
- Đoàn hàng, hộ vệ, quân giữ và quân tấn công dùng chung một giới hạn quân: tối đa bốn vòng và 64 quân mới cho mỗi nguồn.
- Người chơi có thể đặt lệnh Tiêu diệt lên lính vận chuyển đã trinh sát thấy. Giết nó thì mất chuyến hàng đó và việc sản xuất bị chậm lại. Hộ vệ vẫn tiếp tục đánh.
- Đánh được tiền đồn khi nó đang xây. Xây xong nó mới có thêm quân giữ.
- Phá một tiền đồn thì các đợt tấn công chưa xuất phát đến muộn hơn và yếu hơn. Chúng lại tập kết ở hang ổ chính.
- Phá hang ổ chính thì không còn quân mới. Quân còn sống và tiền đồn vẫn ở lại.
- Tiền đồn và tàn tích của nó không tính vào điều kiện thắng.

Thiết lập trong biểu mẫu **Mở rộng hang ổ**, ở trình chỉnh sửa bản đồ hoặc chiến dịch:

- Chọn tối đa bốn Trại Goblin đã có trên bản đồ.
- Đặt thời gian bảo vệ, chuẩn bị, giao hàng, xây dựng, tập kết và chờ, tính bằng giây trong trò chơi, mỗi bước 0,2.
- Đặt số vòng, giới hạn quân dùng chung và số hộ vệ.
- Đánh dấu tối đa tám vùng chữ nhật cấm xây cho mỗi nguồn.
- Đặt giới hạn tiền đồn của bản đồ, từ một đến bốn. Đoàn hàng giữ một chỗ trước khi lên đường, và tiền đồn giữ chỗ đó đến khi bị phá. Hết chỗ thì các nguồn khác chờ và không gửi quân.
- Bỏ hết nguồn trên bản đồ để tắt việc mở rộng.
- Màn chiến dịch có thể tắt việc mở rộng dù bản đồ của nó bật. Nếu không tắt và danh sách của màn trống, màn dùng thiết lập của bản đồ.
- Nguồn trùng, nguồn thiếu và vùng nằm ngoài bản đồ thì không lưu được.

Kỹ năng có báo trước của quái vật hoặc trùm có thể có tầm thi triển (1–32 ô) để chọn mục tiêu. Bán kính vẫn là vùng nó đánh trúng. Kẻ thi triển chết thì cảnh báo bị hủy.

Lớp phủ **Tình báo tiếp tế địch** hiện hang ổ, tiền đồn, đoàn hàng và đường đi như lần cuối vương quốc nhìn thấy, mỗi đường tối đa mười sáu điểm. Trinh sát lại thì được cập nhật.

Trong Chế độ tự do, **Goblin dựng tiền đồn** bật sẵn. Chiến dịch dùng thiết lập riêng của nó.

## Những gì mẫu không bao giờ có

Mẫu không có ID mục Workshop thật, tài khoản Steam hay đường dẫn tuyệt đối. Máy của bạn tạo ID dự án, và tên tệp tính từ thư mục dự án.

## Đọc tiếp

- [Làm sao để tạo bản đồ chơi được?](editors.md)
- [Vì sao chưa thấy thay đổi?](plugins.md)
- [Làm sao để đổi ngôn ngữ?](i18n.md)
- [Wayward Crown](../index.md)
