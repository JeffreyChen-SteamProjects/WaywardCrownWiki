---
title: "Phát triển plugin"
description: "Vì sao chưa thấy thay đổi?"
---

## Vì sao chưa thấy thay đổi?

Thay đổi trong nội dung của bạn có hiệu lực từ ván sau. Ván đang chơi giữ những gì nó đã nạp. Hãy xác thực dự án và các phụ thuộc, rồi bắt đầu ván mới.

<nav class="guide-links" data-search="Tìm kiếm" aria-label="Đọc tiếp">

[Hướng dẫn cho người sáng tạo](creator-tutorial.md)  ·  [Bản địa hóa](i18n.md)  ·  [Trình chỉnh sửa bản đồ và chiến dịch](editors.md)

</nav>

**Dự án cục bộ** → **Xác thực nội dung** → **Chơi thử**

## Tạo và chơi thử

Mở **Sáng tạo & Steam Workshop** từ menu chính, trình quản lý bản đồ hoặc trình quản lý plugin. [Hướng dẫn cho người sáng tạo](creator-tutorial.md) đi qua từng mẫu. Không có Steam bạn vẫn tạo, kiểm tra, chơi thử, nhập và xuất dự án của mình được.

### Dự án

- **Dự án cục bộ** hiện lần kiểm tra cuối của từng dự án và trò chơi này có nạp được không. Chọn một dự án để xem giấy phép, phiên bản trò chơi, những gì nó cần và thư mục.
- **Nhập nội dung** nhận tệp ZIP, tệp bản đồ hoặc thư mục dự án. Bạn cũng có thể kéo chúng vào cửa sổ.
- **Xuất…** lưu thành ZIP hoặc thư mục. **Mở thư mục** cho xem các tệp của dự án.
- Nếu thư mục bạn chọn đã có tên đó, dự án mới sẽ thành name-2, name-3, và cứ thế. Không chọn được thư mục Steam dùng để tải nội dung về.
- Nhấn Enter trên một dự án cục bộ để mở trình sửa của nó.
- Hãy lưu trong trình sửa trước. Còn thay đổi chưa lưu thì xác thực, xuất, chơi thử và đăng đều phải chờ.

### Kiểm tra và chơi thử

- Một bản đồ có tối đa 64 cứ điểm, 256 rương và 32 trùm đặt sẵn.
- Nếu anh hùng không đi được từ lâu đài tới một cứ điểm, rương hoặc trùm đặt sẵn, bạn nhận được cảnh báo. Nếu điều kiện thắng cần tới nó thì tính là lỗi.
- Đường dẫn tệp, giới hạn tệp, danh sách và vòng lặp kích hoạt cũng được kiểm tra.
- Nhấp đúp vào một vấn đề để mở ô bản đồ hoặc định nghĩa liên quan.
- Khi bắt đầu chơi thử, có danh sách plugin theo thứ tự nạp, mỗi plugin đã thêm hoặc thay gì, plugin nào bị bỏ qua và vì sao.
- Trong lúc chơi thử, báo cáo xếp thời gian tick, bộ nhớ và atlas sprite vào mức ổn, nên theo dõi hoặc quá nặng, và cho biết cách cải thiện.

### Trình sửa plugin

- **Nhân bản** sao chép một định nghĩa dưới ID mới.
- Không xóa được định nghĩa khi định nghĩa khác còn dùng nó.
- Lớp, kẻ địch, công trình, cứ điểm và nghiên cứu có bảng thuộc tính: khoảng và mức tăng của chỉ số, vàng rơi ra, giá, lớp mà công trình tuyển, quân mà cứ điểm cử đi và nghiên cứu áp dụng cho ai. ID không tồn tại được đánh dấu ngay.
- Các giai đoạn của trùm là một bảng: mỗi giai đoạn bắt đầu ở mức máu nào và có kỹ năng gì. Số lượng, giới hạn và độ trễ báo hiệu của kỹ năng có ô riêng.
- Phần chưa lưu được giữ làm bản nháp. Nếu trò chơi bị sập, hãy mở lại dự án để khôi phục.

Trong thẻ **Tài nguyên**:

- Kéo tệp vào để nhập. Phần nhìn thấy của mỗi ảnh được so với giới hạn kích thước và bộ nhớ, và bạn xem trước được nó dưới dạng địa hình hoặc biểu tượng.
- Mỗi tệp có dòng ghi nguồn và tác giả, cùng danh sách các định nghĩa dùng nó. Bạn sửa được danh sách đó.
- Đổi tên một tệp thì mọi chỗ dùng nó cũng được sửa theo. Tệp đang được dùng thì không gỡ được.
- Nếu một ô trỏ tới tệp không có, bạn có thể trỏ nó sang tệp khác.

### Bản sao

- Thư mục hoặc ZIP đã nhập, và bản sao làm bằng **Tạo bản sao cục bộ để sửa**, đều có ID dự án riêng. Bản sao giữ tác giả, nguồn và giấy phép, và không nhận cập nhật từ mục Workshop của bản gốc.
- Bản gốc trên Steam vẫn chỉ đọc.
- Giấy phép trống nghĩa là bạn không được phép chia sẻ nó.
- Khi bạn đăng một bản sao, phần xem lại cho biết dự án, phiên bản, tác giả, trang của mục và điều khoản của bản gốc. Muốn gửi, bạn phải xác nhận là giữ ghi nguồn và làm theo điều khoản. Nếu không có giấy phép, bạn phải xác nhận là đã được tác giả cho phép.
- Khi bản gốc bạn đăng ký có bản cập nhật, phần chi tiết của bản sao sẽ ghi rõ.

### Đăng tải

Muốn đăng phải có Steam và bản trò chơi có Workshop.

1. Đăng các plugin bắt buộc trước.
2. Ở bước trang, viết tiêu đề và mô tả. Bạn có thể viết một trang cho mỗi ngôn ngữ. Người chơi dùng ngôn ngữ khác sẽ thấy trang mặc định.
3. Thêm một ảnh xem trước dưới 1 MiB. Bạn có thể tạo ảnh từ dự án hoặc cắt một ảnh thành hình vuông.
4. Nếu muốn, thêm tối đa tám ảnh chụp màn hình. Bạn đổi được thứ tự và đặt chú thích ở cạnh dưới.
5. Chọn thẻ, ngoài loại dự án: Story, Challenge, Bosses, Classes, Enemies, Buildings, Research, Events, Languages, Art.
6. Ở bước phụ thuộc, xác nhận ID mục của các plugin bắt buộc. Chúng phải thuộc cùng một ứng dụng.
7. Ở bước xem lại, kiểm tra các tệp đã thêm, sửa và xóa từ lần đăng trước.
8. Nhấn **Gửi và đăng**. Nội dung gửi đi đúng là nội dung bạn đã xem lại.
9. Tự đăng ký mục của bạn và xem nó có nạp được không. Khi đăng, trò chơi không thử việc này.

- Nút Quay lại và Tiếp (Alt+Mũi tên trái, Alt+Mũi tên phải) chuyển giữa các bước. Khi có vấn đề, bạn được đưa tới đúng bước và ô bị lỗi có viền.
- Đóng cửa sổ thì việc tải lên vẫn tiếp tục. Chỉ hủy được trong lúc chuẩn bị.
- Tải lên mà năm phút không nhích thêm thì bị bỏ.
- Tác vụ thất bại cho biết đã sai ở đâu và phải làm gì tiếp, kèm mã như WS-PERM-R15. Nếu nội dung quá lớn hoặc vượt hạn mức của bạn, nó liệt kê giới hạn của Steam.
- Nếu không rõ kết quả, hãy nhấn **Kiểm tra trên Steam** trước khi thử lại.

Muốn cập nhật một mục:

- Chọn nó trong **Mục tôi đã đăng**. Bạn thấy bản cập nhật sẽ đổi những ô nào của trang, những tệp nào và những mục bắt buộc nào.
- Bạn có thể chỉ cập nhật trang, ảnh xem trước và phụ thuộc, không phải gửi lại nội dung.
- **Nhập trang từ Steam…** so sánh trang trên Steam với bản nháp của bạn. Đánh dấu những ô bạn muốn lấy.

### Mục đã đăng ký

- Chọn một mục trong **Duyệt Workshop** để xem mô tả và các mục bắt buộc. Cài xong, bạn còn thấy trò chơi này có chạy được nó không và nó có thể đổi những gì.
- Steam cài xong và mục qua bước kiểm tra thì mới được dùng. Trò chơi phải đọc được nó, mọi dự án nó cần phải được cài ở phiên bản phù hợp, và không được phụ thuộc thành vòng lặp.
- Nếu hai mục có cùng một dự án, plugin của chính bạn được dùng trước, rồi tới mục cũ nhất.
- Trong lúc Steam cập nhật một mục, bản đã cài vẫn được dùng.
- Thẻ **Đăng ký** ghi trạng thái từng mục: chờ Steam, đang tải xuống, chờ kiểm tra, dùng được, thiếu thứ nó cần, hoặc thất bại và vì sao.
- Nếu tải xuống thất bại, ví dụ vì đầy ổ đĩa, hãy xử lý nguyên nhân rồi nhấn **Thử tải lại**.
- Mục không dùng được thì nhấn **Mở trang của mục** để xem.
- Không có Steam thì các mục đã đăng ký không được nạp.
- Bản Demo và bản đầy đủ là hai ứng dụng riêng. Mỗi bản có mục, bản nháp và hồ sơ nội dung riêng, mỗi tài khoản Steam cũng vậy.

### Bản lưu và nội dung đã đổi

- Trước khi tải một bản lưu, trò chơi kiểm tra nội dung nó đã dùng. Trò chơi liệt kê các dự án đã cập nhật, đã tắt, đã hủy đăng ký hoặc không dùng được, và những nội dung khác đang bật. Nếu bạn đồng ý, bản lưu được tải bằng bản sao đã giữ lại.
- Nếu không tải được, trò chơi cho biết lý do: không có bản sao dùng được, trò chơi đã cập nhật, khác tài khoản Steam hoặc khác ứng dụng, hoặc Steam chưa chạy. Tệp lưu và ván đang chơi không đổi.
- **Nội dung được giữ lại…** trong **Đăng ký** liệt kê các bản sao và những bản lưu cần chúng. Xóa ở đó những bản bạn không cần. Bản sao mà một bản lưu còn cần thì sẽ hỏi trước khi xóa. Không xóa được bản sao mà ván đang chơi dùng.

## Ví dụ

Trình sửa plugin tự ghi các tệp của plugin cho bạn. **Nâng cao** hiện mỗi định nghĩa dưới dạng văn bản. Đây là một con slime nhiều máu hơn, dựa trên slime của trò chơi:

```json
{"id":"sample:slime","base":"SLIME","stats":{"hp":90}}
```

Kỹ năng này đánh trúng mọi thứ trong vòng 5 ô:

```json
{"id":"sample:strike","template":"attack","cooldown":60,"radius":5,"power":10}
```

Trùm có tên này dùng con slime đó, và bắt đầu thi triển kỹ năng khi còn một nửa máu:

```json
{"id":"sample:chief","enemy":"sample:slime","name":"Chief",
 "phases":[{"hp":1,"skills":[]},{"hp":0.5,"skills":["sample:strike"]}],"reward":100}
```

Muốn dùng trùm này trên bản đồ, hãy đặt nó thành trận trùm có tên và chọn điều kiện thắng *Đánh bại một trùm có tên*. Trong **Phụ thuộc**, thêm ID dự án của plugin và khoảng phiên bản như `>=1.0.0, <2.0.0`.

## Định nghĩa và phụ thuộc

- Plugin có thể thêm lớp, kẻ địch, công trình, cứ điểm, kỹ năng, nghiên cứu, sự kiện, trùm có tên, tài nguyên và ngôn ngữ.
- Định nghĩa mới có ID riêng, dạng `namespace:name`, và dựa trên một mẫu hành vi của trò chơi.
- Định nghĩa giữ ID có sẵn thì ghi đè nội dung của trò chơi. Tệp của trò chơi không bao giờ bị đổi.
- Ngoại hình chỉ đổi cách nhân vật hoặc địa hình trông ra sao, không đổi con số nào.

Muốn chỉ đổi vài con số của một lớp anh hùng, quái vật hoặc trùm có tên của trò chơi hay của plugin bắt buộc, hãy giữ ID của nó và thêm `"adjust": true`: `{"id":"SLIME","adjust":true,"stats":{"hp":90,"gold":8}}`.

- Đổi được chỉ số và khoảng của chúng, thiên hướng, phần thưởng và kháng. Tên, hình, kỹ năng và những con số bạn không ghi vẫn như cũ.
- Điều chỉnh từ nhiều plugin được áp dụng theo thứ tự nạp.
- Dự án phải khai báo khả năng overrides.

Nội dung được nạp theo thứ tự mà các phụ thuộc cần. Nếu một phụ thuộc bị thiếu, xung đột hoặc tạo vòng lặp, nội dung không được nạp. Dự án cũ giữ định dạng và thứ tự của nó.

**Hồ sơ nội dung** đặt những gì ván sau sẽ nạp:

- Nó liệt kê các plugin đã chọn theo thứ tự nạp, kèm phiên bản đã cài, đang dùng và được chọn cho lần sau.
- **Lên** và **Xuống** đổi thứ tự khi các phụ thuộc cho phép. Thứ tự được giữ cho cùng tài khoản Steam và cùng ứng dụng.
- Trước khi áp dụng, nó liệt kê những gì sẽ bật hoặc tắt, và những bản đồ, chiến dịch, plugin, bản lưu đang dùng plugin mà bạn sắp tắt.
- Nhấp đúp vào một vấn đề để tìm plugin của nó. Bản đồ hoặc chiến dịch có thể gợi ý những plugin nó cần.
- Nếu một mục đã đăng ký không chọn được, nó cho biết lý do. Ví dụ, đó là bản sao của một plugin của chính bạn.

## Tài nguyên và giới hạn

| Mục | Tài nguyên và giới hạn |
|---|---|
| Kỹ năng | tấn công, hồi máu, khiên, trạng thái, triệu hồi |
| Cây kỹ năng của một lớp | bao nhiêu kỹ năng bị động cũng được, có thể có nhiều kỹ năng ở cùng một cấp |
| Kỹ năng chủ động của một lớp | một kỹ năng đầu tiên, và thêm tối đa 12 kỹ năng trong cùng cây |
| Kỹ năng riêng của một quái vật | tối đa 4 kỹ năng nó thi triển, và một kỹ năng trạng thái để lại trên anh hùng bị nó đánh trúng |
| Hiệu ứng của một công trình | một kỹ năng tấn công, hồi máu, khiên hoặc trạng thái, thi triển mỗi 2 giây đến 12 phút, từ cấp công trình 1–3 |
| Nghiên cứu | đổi một chỉ số |
| Con đường lâu đài | công trình, hiệu ứng, những gì có thêm ở lâu đài cấp 3, và hoặc không có chuyên môn nào, hoặc có từ hai trở lên |
| Sự kiện | vàng, đợt địch, tăng chỉ số |
| Trùm | 1–8 giai đoạn; có thể có máu, tấn công và phòng thủ riêng; tên có thể là khóa ngôn ngữ |
| Ngoại hình | địa hình, lớp anh hùng, quái vật, công trình, cứ điểm địch; chỉ đổi cách trông |
| Hình và âm thanh theo loại | xem danh sách bên dưới |
| Hình và âm thanh của plugin | 256 MiB ảnh đã giải mã cho mọi gói đang bật; 64 MiB âm thanh giữ trong bộ nhớ |
| Gói chỉ có hình và ngôn ngữ | chỉ ngoại hình và ngôn ngữ; định nghĩa khác bị từ chối |
| Bảng hoạt ảnh | PNG: 24 cột × 5 hàng |
| Sprite, biểu tượng, hiệu ứng kỹ năng | PNG; mỗi cạnh 8192 px, tổng 16 triệu điểm ảnh |
| Âm thanh | WAV; mono hoặc stereo, tối đa 30 giây |
| Điểm neo | 0–1 theo chiều ngang, 0–1 theo chiều dọc |
| Khung hiệu ứng | 1–64 |
| Ảnh xem trước | dưới 1 MiB |
| Dự án di động | tối đa 2048 tệp, tổng 64 MiB, mỗi tệp 16 MiB |
| Bản đồ | mỗi cạnh tối đa 2048 ô |
| Chiến dịch | tối đa 127 bản đồ màn |
| Đợt địch của trình kích hoạt | 1–32 kẻ địch, tiến về lâu đài hoặc theo con đường |
| Vùng đất do trình kích hoạt mở ra | bán kính 1–40 ô |
| Lệnh treo thưởng của trình kích hoạt | thưởng 1–99999 vàng, thời hạn 0–6000 tick (20 phút) |
| Tầm khám phá của một lớp | 10–400 ô |
| Ngưỡng rút lui của một lớp | 15%–50% máu |
| Thiên hướng của một lớp (khám phá, săn, trộm, hỗ trợ, từng loại cờ và việc vặt) | 0–3 |

Kỹ năng:

- Anh hùng học một kỹ năng khi đạt cấp của nó và đã có các kỹ năng nó yêu cầu. Các kỹ năng đó phải thuộc cùng một lớp và không được tạo vòng lặp.
- Kỹ năng chủ động là một kỹ năng của plugin, nhưng không bao giờ là triệu hồi. Nó yêu cầu được tối đa 8 kỹ năng của lớp, bị động hoặc chủ động. Kỹ năng đầu tiên không được yêu cầu gì. Mỗi kỹ năng có thời gian chờ riêng.
- Lớp không có kỹ năng chủ động đầu tiên thì giữ kỹ năng của lớp gốc.
- Kỹ năng quái vật thi triển có thể là tấn công, hồi máu, khiên, trạng thái hoặc triệu hồi, mỗi cái có thời gian chờ riêng. Trừ hồi máu, nó chỉ thi triển khi thấy anh hùng. Kỹ năng có báo trước đánh dấu mặt đất trước. Trùm có tên thì thi triển theo giai đoạn.
- Hiệu ứng của công trình tác động lên kẻ địch hoặc anh hùng trong tầm. Trạng thái không cộng dồn.

Con đường lâu đài:

- Một con đường dùng được công trình của trò chơi hoặc của chính plugin. Hiệu ứng có tên giống như ở các con đường của trò chơi.
- Con đường mang ID của một con đường có sẵn thì thay hẳn con đường đó. ID mới thì thêm một con đường, xếp sau các con đường của trò chơi.
- Viết văn bản của nó trong trình sửa plugin, bằng từng ngôn ngữ của plugin.
- Nếu con đường của một vương quốc không còn được nạp, vương quốc chơi như chưa có con đường nào. Bản lưu vẫn giữ lựa chọn đó.

Hình và âm thanh theo loại:

- Lớp anh hùng và quái vật: một bảng hoạt ảnh hoặc một sprite, và một âm thanh.
- Công trình: một sprite và một biểu tượng.
- Cứ điểm địch: một sprite.
- Kỹ năng: một hiệu ứng.
- Ngoại hình địa hình: một sprite, vẽ không trong suốt.
- Ngoại hình của đơn vị hoặc công trình: giống như thứ nó thay hình.
- Thứ khác thì không được dùng và có cảnh báo. Nếu trò chơi không dùng được một hình hoặc âm thanh, nó dùng cái có sẵn.
- Mỗi ảnh tính rộng × cao × 4 vào mức 256 MiB, mỗi tệp tính một lần. Vượt mức đó thì dùng hình có sẵn.

## Tương thích với phiên bản trò chơi

**Phiên bản trò chơi được hỗ trợ** đặt những bản phát hành nào của trò chơi chấp nhận dự án. Hiện giờ hãy dùng `*`, nghĩa là bản nào cũng được. Trò chơi chưa ghi phiên bản phát hành, nên dự án đặt một khoảng phiên bản thì không kiểm tra, nạp hoặc đăng được. Phiên bản của chính dự án và tên nhánh Steam không tính là phiên bản của trò chơi.

## Đọc tiếp

- [Làm sao để thử nhiệm vụ đầu tiên?](creator-tutorial.md)
- [Làm sao để đổi ngôn ngữ?](i18n.md)
- [Làm sao để tạo bản đồ chơi được?](editors.md)
- [Wayward Crown](../index.md)
