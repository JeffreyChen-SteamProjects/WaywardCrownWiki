---
title: "Anh hùng"
description: "Vì sao anh hùng rời nhóm?"
---

## Vì sao anh hùng rời nhóm?

1. Những anh hùng từng sát cánh chiến đấu sẽ nhớ đến nhau. Xem bảng anh hùng để biết đồng đội và tình trạng của họ; đồng đội luôn bọc lót cho nhau.

2. Một anh hùng vừa mất hội quán. Lâu đài sẽ cho tá túc tạm thời; hãy dựng hội quán cùng nghề còn chỗ, nếu không họ sẽ rời đi. Mở Sổ bộ (L) để xem danh sách anh hùng mất hội.

3. Một anh hùng đang tính bỏ đi. Bảng thông tin sẽ nêu lý do và thời gian họ còn chờ; mở Sổ bộ (L) để xem toàn bộ những ai đang định rời đi.

<nav class="guide-links" data-search="Tìm kiếm" aria-label="Đọc tiếp">

[Trang bị và cửa hàng](equipment.md)  ·  [Hệ thống chiến đấu](../systems/combat.md)  ·  [Nghiên cứu và kỹ năng](../systems/research.md)

</nav>

## Tổng quan lớp nhân vật

<!-- hero-classes:begin (written by tools/hero_docs.py from the game's data; do not edit) -->
Mọi lớp anh hùng trong trò chơi, viết từ dữ liệu của nó: sáu lớp mà vương quốc nào cũng chiêu mộ, và các lớp do công trình riêng của một con đường lâu đài chiêu mộ.

| Lớp | Con đường lâu đài | Chiêu mộ tại | Máu | Tấn công | Tầm tấn công | Kỹ năng |
|---|---|---|---|---|---|---|
| **Chiến binh** | — | Doanh trại | 56–120 | SỨC | 3 | Đánh mạnh, Tường khiên, Cuồng chiến, Lãnh chúa, Tiếng Thét Chiến Trận |
| **Pháp sư** | — | Tháp Pháp sư | 20–52 | TRÍ | 12 | Tia lửa, Khiên mana, Sét liên hoàn, Đại pháp sư, Lốc Lửa |
| **Xạ thủ** | — | Nhà Xạ thủ | 36–80 | NHẸ | 11 | Bắn chính xác, Né tránh, Bắn loạt, Mắt đại bàng, Phá Phong |
| **Vệ binh** | — | Trạm gác | 40–96 | SỨC | 3 | Cảnh giác, Gia cố, Khiêu khích, Pháo đài, Hộ vệ cận kề |
| **Thợ xây** | — | Phường hội Thợ xây | 24–56 | — | 3 | Sửa nhanh, Tăng cường, Bậc thầy chế tạo, Kiến trúc sư, Sửa chữa khẩn cấp |
| **Kẻ trộm** | — | Hội đạo tặc | 28–64 | NHẸ | 3 | Đâm lén, Né tránh, Móc túi, Vũ điệu bóng tối, Lẩn đi |
| **Kỵ sĩ Khiên** | Thủ hộ | Pháo đài | 72–136 | SỨC | 3 | Cảnh giác, Tường khiên, Khiêu khích, Pháo đài, Khiên Thệ ước, Lời thề Thế thân, Xông tới Cứu viện |
| **Tu sĩ Cứu thương** | Thủ hộ | Thánh đường | 40–80 | TRÍ | 3 | Cảnh giác, Khiên mana, Gia cố, Pháo đài, Lời nguyện Chữa lành |
| **Người dẫn đường** | Hoang dã | Trại hoang | 40–84 | NHẸ | 11 | Bắn chính xác, Né tránh, Bắn loạt, Mắt đại bàng, Dấu ấn Thợ săn |
| **Người giữ thú** | Hoang dã | Trại thú | 52–108 | SỨC | 3 | Đánh mạnh, Né tránh, Cuồng chiến, Mắt đại bàng, Chim ưng Tập kích, Lần theo Dấu vết, Bạn đồng hành Thú, Bạn đồng hành Yểm trợ, Sơ cứu Thảo dược |
| **Kỵ sĩ Mộ phần** | Bất tử | Nhà hài cốt | 76–140 | SỨC | 3 | Đánh mạnh, Tường khiên, Cuồng chiến, Lãnh chúa, Giáp Xương |
| **Tử linh sư** | Bất tử | Hầm mộ | 32–72 | TRÍ | 3 | Tia lửa, Khiên mana, Sét liên hoàn, Đại pháp sư, Ấn Tàn úa, Vệ binh Hài cốt, Món nợ Linh hồn |
| **Chấp pháp quan** | Trật tự | Sở Tuần luật | 64–124 | SỨC | 3 | Cảnh giác, Tường khiên, Khiêu khích, Lãnh chúa, Phong tỏa, Lệnh Tập hợp, Tuần tra Báo động |
| **Người gác đường** | Trật tự | Trạm thu thuế | 44–92 | NHẸ | 10 | Bắn chính xác, Né tránh, Bắn loạt, Mắt đại bàng, Hộ tống |
| **Chiến binh Thệ nguyện** | Dũng cảm | Chiến đường | 68–132 | SỨC | 3 | Đánh mạnh, Né tránh, Cuồng chiến, Lãnh chúa, Đòn Phá trận, Công phá Tường thành, Cuồng huyết |
| **Người cầm cờ** | Dũng cảm | Kho quân nhu | 56–112 | SỨC | 3 | Đánh mạnh, Tường khiên, Khiêu khích, Lãnh chúa, Tiếng gầm Bất khuất |
| **Ma kiếm sĩ** | Bí thuật | Học viện | 48–100 | TRÍ | 3 | Tia lửa, Né tránh, Sét liên hoàn, Đại pháp sư, Trảm Quang, Bước lùi Pha, Phản kích Cổ tự |
| **Thuật sĩ Cộng hưởng** | Bí thuật | Tháp Cộng hưởng | 32–70 | TRÍ | 11 | Tia lửa, Khiên mana, Sét liên hoàn, Đại pháp sư, Bùa hộ Cổ tự |
| **Hộ vệ Khế ước** | Thương mại | Thương hội | 64–120 | SỨC | 3 | Cảnh giác, Tường khiên, Khiêu khích, Pháo đài, Thế Hộ hàng, Hành quân Thần tốc, Nhiệm vụ Hộ tống |
| **Trưởng đoàn buôn** | Thương mại | Kho hàng | 44–92 | NHẸ | 3 | Bắn chính xác, Né tránh, Bắn loạt, Mắt đại bàng, Dấu Thương lộ |
| **Thẩm phán Hắc thệ** | Bạo chúa | Tòa Hắc thệ | 52–104 | TRÍ | 3 | Tia lửa, Khiên mana, Khiêu khích, Đại pháp sư, Ấn Kinh hãi, Thiết thệ Hộ vệ |
| **Người cưỡng chế** | Bạo chúa | Sở Trưng thu | 72–136 | SỨC | 3 | Đánh mạnh, Tường khiên, Cuồng chiến, Lãnh chúa, Phán quyết Xiềng xích |
| **Nhà giả kim** | — | Hội giả kim | 36–68 | TRÍ | 8 | Phi tiêu chuẩn xác, Tạp dề thực chiến, Pha chế chuẩn xác, Bậc thầy chưng cất, Giả kim thực chiến |
| **Người lùn** | — | Sảnh người lùn | 72–120 | SỨC | 3 | Sinh từ đá, Râu sắt, Nhịp búa, Trái tim núi, Phá địa, Da đá |
| **Tu sĩ rừng** | — | Lùm cây thiêng | 44–76 | TRÍ | 8 | Thân vỏ cây, Sức sống hoang dã, Bão lá, Trái tim rừng, Rễ quấn, Hồi xuân, Gai bùng nổ |
<!-- hero-classes:end -->

## Chỉ số chi tiết

| Lớp | HP | STR | AGI | INT | LCK |
| --- | --- | --- | --- | --- | --- |
| Chiến binh | 56–120 | 2–6 | 1–3 | 1–2 | 1–3 |
| Pháp sư | 20–52 | 1–1 | 1–2 | 3–7 | 1–4 |
| Xạ thủ | 36–80 | 1–4 | 2–5 | 1–3 | 1–4 |
| Vệ binh | 40–96 | 1–3 | 1–2 | 1–2 | 1–2 |
| Thợ xây | 24–56 | 1–2 | 1–4 | 1–2 | 1–3 |
| Kẻ trộm | 28–64 | 1–3 | 2–6 | 1–3 | 2–5 |
| Kỵ sĩ Khiên | 72–136 | 2–5 | 1–2 | 1–2 | 1–2 |
| Tu sĩ Cứu thương | 40–80 | 1–3 | 1–3 | 2–5 | 1–3 |
| Người dẫn đường | 40–84 | 1–4 | 3–6 | 1–3 | 1–4 |
| Người giữ thú | 52–108 | 2–5 | 2–4 | 1–2 | 1–3 |
| Kỵ sĩ Mộ phần | 76–140 | 3–6 | 1–3 | 1–2 | 1–3 |
| Tử linh sư | 32–72 | 1–2 | 1–3 | 3–6 | 1–3 |
| Chấp pháp quan | 64–124 | 2–5 | 1–3 | 1–3 | 1–3 |
| Người gác đường | 44–92 | 2–4 | 2–5 | 1–3 | 1–3 |
| Chiến binh Thệ nguyện | 68–132 | 3–6 | 1–3 | 1–2 | 1–3 |
| Người cầm cờ | 56–112 | 2–5 | 2–4 | 1–3 | 1–3 |
| Ma kiếm sĩ | 48–100 | 2–4 | 2–4 | 2–5 | 1–3 |
| Thuật sĩ Cộng hưởng | 32–70 | 1–2 | 1–3 | 3–6 | 1–4 |
| Hộ vệ Khế ước | 64–120 | 2–5 | 1–3 | 1–2 | 1–3 |
| Trưởng đoàn buôn | 44–92 | 2–4 | 2–5 | 1–3 | 2–4 |
| Thẩm phán Hắc thệ | 52–104 | 2–4 | 1–3 | 2–5 | 1–3 |
| Người cưỡng chế | 72–136 | 3–6 | 1–3 | 1–2 | 1–3 |
| Nhà giả kim | 36–68 | 1–2 | 2–4 | 3–5 | 1–3 |
| Người lùn | 72–120 | 2–4 | 1–2 | 1–2 | 1–3 |
| Tu sĩ rừng | 44–76 | 1–2 | 2–3 | 2–5 | 1–3 |

## Hệ thống tính cách

Mỗi anh hùng có bốn giá trị tính cách (0.0 – 1.0) ảnh hưởng đến việc họ có nhận lệnh truy nã hay không:

| Đặc điểm | Hiệu ứng |
|-----------|----------|
| **Tham lam** | Giá trị cao nghĩa là anh hùng quan tâm nhiều hơn đến phần thưởng |
| **An toàn** | Giá trị cao nghĩa là anh hùng tránh nguy hiểm |
| **Vinh quang** | Giá trị cao nghĩa là anh hùng thích nhiệm vụ chiến đấu |
| **Ham khám phá** | Giá trị cao nghĩa là anh hùng thích khám phá |

Phần chi tiết của anh hùng ghi mỗi giá trị bằng một từ: dưới 0,35 là **thấp**, dưới 0,7 là **vừa**, từ 0,7 trở lên là **cao**.

**Cách anh hùng cân nhắc một lệnh truy nã**:

- Phần thưởng được tính theo lòng tham của anh hùng, một phần trăm cho mỗi vàng, và càng ít giá trị khi cấp của anh hùng càng cao (từ cấp 2, anh hùng chia nó cho cấp × 0,6)
- Danh tiếng của lệnh truy nã được tính theo khát khao vinh quang của anh hùng, còn mức nguy hiểm thì trừ đi theo sự thận trọng của nó
- Lệnh Khám phá được cộng thêm một chút từ anh hùng ham khám phá (0,3 × ham khám phá), và danh vọng cũng cộng thêm một chút
- Khoảng cách trừ đi, cũng ít hơn với cấp cao hơn, và anh hùng còn dưới 40% máu tính mức nguy hiểm thêm hai lần nữa

- Dấu **Cảnh báo** không bao giờ được nhận
- Phần thưởng dưới **cấp × 20** vàng bị từ chối ngay
- Vệ binh không bao giờ nhận truy nã: thay vào đó họ tuần tra thành
- Anh hùng dưới cấp 8 từ chối các lệnh truy nã nằm trong vùng cảnh báo
- Anh hùng nhận lệnh truy nã có điểm cao nhất, nếu điểm đó trên 0.1

## Hệ thống trạng thái

Phần chi tiết của anh hùng cho biết nó đang làm gì. Từ **Rảnh rỗi**, nó lên đường **Đi đến truy nã**, **Đang khám phá**, **Đang tuần tra** hoặc **Đang sửa chữa** (chỉ Thợ xây), hoặc bắt đầu **Đang chiến đấu**; sau trận đánh nó **Đang trở về** nhà, rồi **Đang nghỉ** để hồi sức, và sau đó lại **Rảnh rỗi**.

## Hệ thống trọ

- Khi máu thấp, anh hùng đi nghỉ và hồi phục ở nơi gần nhất còn chỗ: hội của chính mình (hội đã chiêu mộ họ, hoặc hội họ chuyển đến), quán trọ hoặc trại hoang. Lâu đài chỉ cho anh hùng không có hội ngủ lại; ai có hội đã đầy thì chờ giường ở đó. Giữa những nơi gần ngang nhau, hội của mình được chọn trước (tính như gần hơn 8 ô); kẻ chạy thoát thân thì đến nơi gần nhất
- Anh hùng đang nghỉ vào trạng thái **Đang nghỉ**: biến mất khỏi bản đồ và trở nên bất tử
- Mỗi công trình có thể chứa tối đa **3** người trọ
- Nếu công trình bị phá hủy, tất cả người trọ bên trong lập tức được thả ra
- Anh hùng tự động rời trọ khi HP hồi đầy

## Hệ thống lên cấp

| Mục | Mô tả |
|-----|-------|
| Cấp tối đa | 20 |
| XP cơ bản | 40 XP (để đạt Lv. 2) |
| XP để lên cấp tiếp theo | 40, nhân 1,6 cho mỗi cấp sau cấp đầu tiên (40 ở cấp 1, 64 ở cấp 2, khoảng 102 ở cấp 3) |
| XP nhỏ giọt | Mỗi đòn đánh nhận 1/5 XP tiêu diệt |
| Chia phần hạ gục | Vàng và XP của một lần hạ gục được chia mà không thêm gì: anh hùng ra đòn cuối giữ 60% khi có người cùng chia, phần còn lại chia đều cho tối đa 3 anh hùng đang chiến đấu trong vòng 6 ô hoặc, trong vòng 10 ô, đã chăm sóc một anh hùng khác trong 30 giây vừa qua |
| XP truy nã | Khám phá 15 XP, Phòng thủ 25 XP, Tiêu diệt 30 XP |

Khi lên cấp, chỉ số chính và phụ tăng cùng với HP.

**Cây kỹ năng**: kỹ năng của một lớp là một cái cây, không phải một số ô cố định: mỗi kỹ năng có cấp độ để học và có thể đòi các kỹ năng khác trước, và cây lớn đúng bằng số kỹ năng lớp đó có. Anh hùng học mọi kỹ năng mà cấp độ và những gì đã học cho phép. Bảng của anh hùng hiển thị cái cây: kỹ năng đã có in đậm, kỹ năng sắp tới màu xám kèm cấp độ sẽ có, mỗi kỹ năng nằm dưới kỹ năng nó đòi. Kỹ năng ghi (chủ động) là kỹ năng anh hùng tự dùng; các kỹ năng khác thay đổi chỉ số của anh hùng vĩnh viễn. Mọi lớp đều dùng được tất cả kỹ năng chủ động của lớp mình từ cấp 1. Hiệu quả ban đầu là 50%, tăng lên 75% ở cấp 4 và 100% ở cấp 7. Thời gian hồi chiêu không đổi.

## Tiêu danh tiếng

Tấm biển ở góc trên bên trái cho biết danh tiếng có thể tiêu và bậc hiện tại. Bậc tính theo toàn bộ danh tiếng từng kiếm được, nên tiêu đi không làm giảm bậc. Có bốn thứ để mua:

| Mục | Giá | Tác dụng |
|-----|-----|----------|
| **Mời anh hùng dày dạn** | 40 danh tiếng | Một anh hùng đến hội quán ngay, thấp hơn anh hùng giỏi nhất của bạn 2 cấp (thấp nhất cấp 3, cao nhất cấp 10). Hội quán phải còn chỗ. |
| **Chọn đặc tính của tân binh kế tiếp** | 20 danh tiếng | Rút 3 đặc tính, bạn chọn một cho tân binh kế tiếp của hội quán. Hội quán không nhận ai cho đến khi bạn chọn, và mỗi hội quán chỉ chờ một lựa chọn. |
| **Lời hiệu triệu hoàng gia** | 15 danh tiếng | Cờ truy nã thu hút anh hùng mạnh hơn cho đến khi kết thúc, mỗi cờ một lần. Anh hùng vẫn tự quyết định: việc quá nguy hiểm hoặc trả quá ít thì vẫn không nhận. |
| **Hồi sinh bằng danh tiếng** | 25 danh tiếng + 500 vàng | Đưa một anh hùng đã ngã xuống trở lại với nửa số vàng thường lệ. |

Chọn hội quán, cờ truy nã hoặc anh hùng đã ngã xuống để thấy nút bấm. Nút màu xám cho biết còn thiếu gì. Các nút xuất hiện khi bạn đã kiếm được tổng cộng 15 danh tiếng. Trang Vương quốc liệt kê những gì có thể mua và dẫn đến từng nơi mua được.

## Cuộc sống riêng của các anh hùng

Một anh hùng không có việc gì làm sẽ cân nhắc mọi lựa chọn và chọn điều tốt nhất: một lệnh truy nã, một việc trong thị trấn, hoặc đi khám phá.

- **Việc vặt**: mua trang bị tốt hơn ở lò rèn, bổ sung thuốc ở chợ, học ở thư viện, nghỉ một buổi tối ở quán trọ (15 vàng; đài phun nước hoặc vườn thì miễn phí), hoặc về nhà khi bị thương hay mệt. Mỗi việc cần có công trình, vàng và nhu cầu thật sự, và anh hùng sẽ đi bộ đến công trình đó để làm. Khi còn thấy quái vật hoặc một hang ổ đã biết còn đứng, anh hùng khỏe mạnh không nghỉ buổi tối: họ đi đánh mục tiêu gần nhất mà họ dám (hang ổ ở mọi cấp, kể cả cấp 1, khi ham danh vọng hơn thận trọng), hoặc đi thám hiểm. Nơi vừa thấy quái vật vẫn được săn thêm ba phút, cho đến khi vương miện thấy chỗ đó trống; anh hùng không tiến đánh một hang ổ đã biết thì săn quanh nó, ngoài tầm đánh của mình tới tường hang.
- **Cam kết**: anh hùng đi hết chuyến đã bắt đầu. Chỉ chuyến khám phá mới bị bỏ dở, sau 30 giây, khi có lựa chọn rõ ràng tốt hơn. Nguy hiểm vẫn được ưu tiên: anh hùng bị thương nặng sẽ tới nơi nghỉ gần nhất.
- **Cứ điểm**: ở mọi cấp, kể cả cấp 1, những anh hùng gan dạ tự tiến đánh các cứ điểm địch đã biết khi dám một mình đối đầu; anh hùng nào cũng có thể lẻn vào lấy cắp, kẻ trộm hăng nhất. Tuy vậy, khi không được trả công, anh hùng chỉ tiến đánh hay cướp một cứ điểm khi rõ ràng mạnh hơn; muốn họ đánh hang ổ ngang sức thì phải treo thưởng.
- **Hỗ trợ**: một anh hùng thuộc lớp chăm sóc người khác (chữa trị, che chắn, cổ vũ hoặc đỡ đòn thay) và không có việc riêng sẽ đi cùng một nhóm: anh hùng gần nhất trong vòng 30 ô đang trên đường tới việc treo thưởng hay một cuộc hành quân, hoặc đang chiến đấu, mà nó dám cùng nhóm đó đảm nhận. Nó đi theo khi nhóm di chuyển và rời đi khi nhóm chết, dừng lại hoặc về nhà, khi chính nó bị thương, hoặc sau 2 phút.
- **Ký ức**: một anh hùng giữ lại vài điều đã xảy ra với mình, mỗi điều trong vài phút. Người có bang hội bị tấn công coi treo thưởng phòng thủ đáng giá hơn 30%; người được anh hùng khác giúp khi bị thương nặng, hoặc được trả thưởng bên cạnh người khác, coi trọng hơn treo thưởng mà anh hùng đó đang nhận; người phải quay về vì bị thương nặng, hoặc thấy một anh hùng như thế ngã xuống, muốn cơ hội tốt hơn trong vòng 12 ô quanh nơi đó. Bảng anh hùng liệt kê những gì nó nhớ.
- **Bang hội đã mất**: anh hùng có bang hội bị phá hủy hoặc bị dỡ bỏ không bị mất. Nó tự chuyển đến công trình gần nhất tuyển lớp của mình và còn chỗ, kể cả bang hội được xây lại. Cho đến lúc đó lâu đài che chở nó: 3 anh hùng cho mỗi cấp lâu đài trong 5 phút, số còn lại trong 100 giây. Anh hùng hết thời gian sẽ rời vương quốc cùng những gì nó mang; nhật ký và biên niên sử báo trước, và bảng của nó đếm giây.
- **Những gì anh hùng thể hiện**: anh hùng giật mình khi bị đánh trúng, giơ tay khi kỹ năng kích hoạt, reo mừng khi lên cấp và khuỵu xuống nơi mình ngã trước khi bụi phủ lấy. Khi bật “Giảm chuyển động” (Cài đặt), anh hùng không làm những điều này.
- **Thiên hướng theo lớp**: mỗi lớp có thói quen riêng. Chiến binh đánh đến khi bị thương nặng và thích tấn công cứ điểm; pháp sư ở gần thị trấn, rút lui sớm và thích học tập; xạ thủ đi xa và ưa lệnh truy nã khám phá; kẻ trộm chọn lệnh truy nã trả cao nhất và trộm ở cứ điểm; vệ binh và thợ xây ở lại thị trấn. Sự thận trọng và tò mò của từng anh hùng làm thay đổi đôi chút, và bảng thông tin anh hùng liệt kê thiên hướng của họ. Tầm hoạt động của mỗi anh hùng cũng khác nhau: càng gan dạ và tò mò thì càng đi xa lâu đài, nên hai anh hùng cùng lớp không ở mãi cùng một vùng. Anh hùng trước hết tìm đến vùng đất chưa biết trong tầm của mình; khi không còn nữa, anh ta đi xa hơn một chút và băng sang phía bên kia tầm của mình thay vì quanh quẩn quanh thị trấn.
- **Đánh trả**: khi quái vật tấn công một anh hùng trong khoảng hai giây vừa qua (cắn, đánh, bắn tên hay dùng kỹ năng; cả đòn bị né cũng tính), anh hùng đánh trả: lao vào đúng con quái vật đó trước mọi việc khác (chuyến đi, một vụ trộm, việc vặt), dù nó đứng ở đâu; nếu nó bắn từ ngoài tầm nhìn của anh hùng, anh hùng sẽ đi bộ tới chỗ nó và đánh khi đã trong tầm. Lớp nào cũng vậy, kể cả Thợ xây, vốn bình thường không bao giờ chiến đấu và chỉ đánh con quái vật đã tấn công mình. Việc đánh trả kéo dài chừng nào con quái vật đó còn sống và còn tìm thấy được: nằm trong tầm nhìn của anh hùng, hoặc vẫn hiện trên bản đồ vì đã tấn công anh hùng. Nó kết thúc khi quái vật ngã xuống hoặc khuất tầm mắt, hoặc khi anh hùng nhụt chí và quyết định bỏ chạy; lúc đó anh hùng bỏ cuộc truy đuổi và quyết định lại từ đầu. Anh hùng đang trên đường về nhà hay đi nghỉ thì không đánh trả. Con quái vật đã tấn công anh hùng hiện trên bản đồ trong 10 giây dù nó ở đâu, để thấy ngay kẻ tấn công.
- Tính cách, tốc độ và đường lui ảnh hưởng đến cơn thịnh nộ. Anh hùng nổi giận sẽ không chạy. Hãy bảo vệ tân binh bằng sắc lệnh.
- **Đọc hiểu anh hùng**: bảng thông tin anh hùng cho biết họ đang làm gì và vì sao, đang đi đâu, cần gì, và thái độ với từng lệnh truy nã đang mở: đang trên đường, đang bận, hoặc lý do từ chối cùng mức thưởng sẽ khiến họ đổi ý. Bảng thông tin lệnh truy nã nhóm các anh hùng theo những lý do đó, người dễ thuyết phục nhất xếp trước. Cuối bảng là lịch sử của anh hùng, tám việc gần nhất kèm giờ trong trò chơi: trang bị đã mua và những gì đã học, các lệnh truy nã đã nhận và điều khiến nó quyết định (tiền công, đã có người khác nhận, hoặc những gì nó nhớ), được trả bao nhiêu và cùng với ai, ai đã tới giúp khi nó bị thương nặng, và khi nào nó quay về nhà.

## Anh hùng và các phe

Thành viên hội nổi loạn, kẻ phản bội và gián điệp loài người dùng cùng nghề, kỹ năng đã học, trang bị và thuốc với anh hùng được tuyển. Họ chiến đấu và hỗ trợ theo quan hệ phe, dùng tiền và vật tư hữu hạn của hội mình, rồi hồi phục tại trại còn tồn tại. Kẻ phản bội giữ tên và lịch sử; phe của gián điệp chưa lộ diện được ghi là chưa rõ. Anh hùng bên ngoài không dùng chung nghiên cứu hay chỉ tiêu tuyển quân của vương quốc. Cọ anh hùng trong trình chỉnh sửa đặt được anh hùng của vương quốc, đồng minh, trung lập hoặc thù địch.

**Gấu nâu · Chim ưng săn mồi** — Gọi một chó săn. Từ cấp 8 chọn chim ưng linh hoạt khi gặp địch đánh xa, gấu khỏe khi gặp giáp nặng hoặc nhóm từ ba, còn lại chọn chó săn. Theo chủ trên đất đi được, không để lại chiến lợi phẩm và không sang nhiệm vụ mới.

### Bạn đồng hành lâu dài

Đóng góp thực tế trong giao tranh chung nguy hiểm tạo tình đồng đội hai chiều. Hồi máu hiệu quả, sát thương được lá chắn hấp thụ hoặc nhận thay cho một anh hùng nguy kịch có thể để lại món nợ cứu mạng từ người được giúp; hợp tác bổ trợ lặp lại có thể tạo quan hệ cộng sự hai chiều. Mỗi anh hùng giữ tối đa ba người bạn quan trọng qua bản lưu và các màn chiến dịch cho phép chuyển anh hùng. Quan hệ yếu phai dần khi không tương tác; cái chết hoặc rời đi vĩnh viễn xóa các liên kết liên quan. Chỉ nhận phần chiến lợi phẩm, đứng gần, giúp đỡ không hiệu quả và hủy cờ không làm quan hệ mạnh hơn. Công việc chung đã hoàn thành được ghi vào lịch sử anh hùng; quan hệ không tăng vĩnh viễn sức tấn công hay giáp.

### Lời mời đồng đội

Anh hùng tự nguyện nhận nhiệm vụ tiền thưởng đánh cứ điểm địch có thể mời tối đa ba đồng đội rảnh ở gần. Mỗi người tự cân nhắc sức khỏe hiện tại, tiếp tế, nguy hiểm, quãng đường và phần thưởng dự kiến, đồng thời có thể chọn việc khác. Lời mời đang chờ giữ một số chỗ tập kết hữu hạn nhưng vẫn để chỗ cho người tình nguyện khác. Chúng có hạn và thời gian chờ mời lại, không đặt lại thời gian tập kết hay giành anh hùng đang nghỉ, cứu hộ, chiến đấu hoặc làm việc khác. Nhận hay từ chối không đổi độ bền quan hệ. Bản lưu giữ lời mời hiện tại; bản đồ chiến dịch mới xóa lời mời và thời gian chờ nhưng giữ danh tính đồng đội.

### Đồng đội cùng đường

Anh hùng giữ đường đi và quyết định rút lui riêng. Khi hành quân an toàn đến cứ điểm, họ có thể đợi một đồng đội gần đó bị tụt lại một lần, tối đa tám giây. Người hỗ trợ ưu tiên đồng đội có thể đến an toàn, ngừng theo khi đổi việc hoặc nguy hiểm và không đuổi ngoài tầm thường. Mất đồng đội để lại sự thận trọng cục bộ ngắn hạn có giới hạn và một mục lịch sử, không tăng bất mãn. Lưu giữ hạn đợi ban đầu; bản đồ mới xóa việc đợi.

### Hiểu lựa chọn của đồng đội

Chi tiết anh hùng hiển thị tối đa ba đồng đội, nguồn gốc quan hệ và việc cùng làm, ở nơi khác trong vương quốc hay hậu phương. Chi tiết tiền thưởng hiển thị trả lời, lý do từ chối và thời gian còn lại theo hạn gốc. Có thể tìm vị trí đồng đội còn sống qua tên. Cứu hộ, hợp tác và mất mát quan trọng vào biên niên sử cùng chuyện kết toán; tin lặp được gộp, cái chết và rời đi vĩnh viễn được phân biệt.

<!-- BEGIN COMBAT PAIRINGS -->
### Phối hợp chiến đấu

Mỗi thử thách độc lập bắt đầu với 8 anh hùng cấp 8 và 7000 vàng tổng vốn bao gồm công trình, nâng cấp cần thiết, nghiên cứu, một bình thuốc mỗi người, thuốc độc hoặc tiếp tế công thành hữu hạn, và 200 vàng mỗi anh hùng (phần dư nằm trong ngân khố). Anh hùng tự di chuyển và dùng kỹ năng; hãy dẫn dắt họ bằng công trình và lệnh treo thưởng. Mọi kẻ địch đều từ cấp kỳ cựu trở lên, tiến quân từ xa ngoài tầm nhìn; mỗi thử thách kéo dài tối đa 20 phút.

#### Duy trì bằng khiên

Khiên và chữa trị vẫn cần người gây sát thương để phá giáp nặng.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Kỵ sĩ Khiên ×2, Tu sĩ Cứu thương ×2, Xạ thủ ×2, Pháp sư ×2 | Pháo đài, Thánh đường, Tháp Pháp sư | Dệt lá chắn, Rèn chữa trị | 7000 | 80.6–122 | 8 | 33.42–46.49 | 77 / 66, 0 / 90 |
| 2 | Chiến binh ×2, Pháp sư ×2, Xạ thủ ×4 | Doanh trại, Tháp Pháp sư, Nhà Xạ thủ | Chiến thuật, Ái lực huyền bí | 7000 | 80–174.6 | 8 | 26.49–49.59 | 0 / 0, 0 / 0 |

#### Khống chế bằng độc

Độc tốn lọ phải mua bằng tiền và giảm hiệu quả trước thanh tẩy hoặc địch đứng tản mát.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Nhà giả kim ×2, Kỵ sĩ Khiên ×2, Tu sĩ Cứu thương ×2, Xạ thủ ×2 | Hội giả kim, Pháo đài, Thánh đường, Bàn thờ thanh tẩy | Thuốc ăn mòn, Dệt lá chắn, Tầm thanh tẩy | 7000 | 84–134 | 8 | 25.01–35.1 | 0 / 67, 62 / 49 |
| 2 | Pháp sư ×3, Xạ thủ ×3, Chiến binh ×2 | Tháp Pháp sư, Nhà Xạ thủ, Bàn thờ thanh tẩy | Ái lực huyền bí, Mắt tinh, Tầm thanh tẩy | 7000 | 92.6–104.6 | 8 | 29.16–31.97 | 0 / 0, 0 / 0 |

#### Tháp tầm xa

Tháp canh chỉ giữ được vùng cố định; thợ săn và công binh phá nổ sẽ trừng phạt hậu tuyến sơ hở.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Vệ binh ×2, Xạ thủ ×4, Người gác đường ×2 | Trạm gác, Nhà Xạ thủ, Trạm thu thuế, Tháp bắn tên, Tháp bắn tên, Tháp băng giá, Đài lửa hiệu | Lưới băng, Thấu kính hiệu, Mắt tinh | 7000 | 60.6–74 | 8 | 18.57–22.28 | 0 / 19, 0 / 0 |
| 2 | Chiến binh ×3, Pháp sư ×2, Xạ thủ ×3 | Doanh trại, Tháp Pháp sư, Tháp bắn tên, Tháp băng giá | Chiến thuật, Lưới băng | 7000 | 72.6–86 | 8 | 17.79–23.28 | 0 / 0, 0 / 0 |

#### Viễn chinh cùng thú

Thú đồng hành phụ thuộc vào Người giữ thú còn sống; tiền tuyến vững chắc sẽ làm cùn sức bùng nổ của chúng.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Người giữ thú ×3, Người dẫn đường ×3, Xạ thủ ×2 | Trại thú, Trại hoang, Nhà Xạ thủ | Huấn luyện bầy, Hộ vệ thú, Đường tên thẳng | 7000 | 64–74 | 8 | 34.32–35.44 | 0 / 0, 0 / 0 |
| 2 | Chiến binh ×2, Xạ thủ ×3, Pháp sư ×3 | Doanh trại, Nhà Xạ thủ, Tháp Pháp sư | Mắt tinh, Chiến thuật | 7000 | 64–72.6 | 8 | 30.34–32.45 | 0 / 0, 0 / 0 |

#### Xung kích cận chiến

Đợt xung kích cận chiến tốc độ cao dễ vỡ trước vùng độc và hỏa lực chéo.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Chiến binh Thệ nguyện ×4, Người cầm cờ ×2, Xạ thủ ×2 | Chiến đường, Kho quân nhu, Nhà Xạ thủ | Huyết thệ, Hộ kỳ | 7000 | 58–66 | 8 | 18.27–22.66 | 0 / 0, 0 / 0 |
| 2 | Chiến binh ×4, Pháp sư ×2, Xạ thủ ×2 | Doanh trại, Tháp Pháp sư, Nhà Xạ thủ | Chiến thuật, Da sắt | 7000 | 58.6–62 | 8 | 19.45–21.06 | 0 / 0, 0 / 0 |

#### Phá vây công thành

Tiếp tế công thành có hạn; hãy bảo vệ tuyến tiếp tế và san phẳng hang ổ trước khi viện binh kéo tới.

| # | Anh hùng | Công trình | Nghiên cứu | Vốn | Thời gian (giây) | Sống | Sát thương/giây | Chữa trị / khiên hấp thụ |
|---|---|---|---|---|---|---|---|---|
| 1 | Người cầm cờ ×2, Chiến binh Thệ nguyện ×2, Xạ thủ ×4 | Kho quân nhu, Chiến đường, Nhà Xạ thủ | Tiếp tế công thành, Huyết thệ | 7000 | 98–102 | 8 | 46.89–46.99 | 0 / 0, 0 / 0 |
| 2 | Xạ thủ ×4, Chiến binh ×2, Pháp sư ×2 | Nhà Xạ thủ, Doanh trại, Tháp Pháp sư | Mắt tinh, Chiến thuật | 7000 | 94–96.6 | 8 | 46.39–48.23 | 0 / 0, 0 / 0 |

<!-- END COMBAT PAIRINGS -->

## Đọc tiếp

- [Khi nào tiền về kho bạc?](equipment.md)
- [Có đường rút lui không?](../systems/combat.md)
- [Mua nghiên cứu ở đâu?](../systems/research.md)
- [Wayward Crown](../index.md)
