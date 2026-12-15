---
title: "Hệ thống chiến đấu"
description: "Có đường rút lui không?"
---

## Có đường rút lui không?

1. Tính cách, tốc độ và đường lui ảnh hưởng đến cơn thịnh nộ. Anh hùng nổi giận sẽ không chạy. Hãy bảo vệ tân binh bằng sắc lệnh.

2. Những anh hùng từng sát cánh chiến đấu sẽ nhớ đến nhau. Xem bảng anh hùng để biết đồng đội và tình trạng của họ; đồng đội luôn bọc lót cho nhau.

3. Cờ cứu hộ thu hút người hộ tống. Xem cơ hội thắng rồi ban lệnh săn.

<nav class="guide-links" data-search="Tìm kiếm" aria-label="Đọc tiếp">

[Nhà phiêu lưu](../gameplay/adventurers.md)  ·  [Kẻ thù](../gameplay/enemies.md)  ·  [Hệ thống truy nã](../gameplay/bounties.md)

</nav>

## Tính toán sát thương

### Phòng thủ

Sát thương nhận vào = sát thương trừ đi DEF của mục tiêu, nhưng luôn ít nhất là 1

## Hệ thống đạn

Mỗi đơn vị chiến đấu từ xa bắn một loại đạn riêng, nên nhìn vật đang bay là biết ai bắn. Các lớp còn lại đánh cận chiến dù với tới 3 ô:

| Lớp | Loại đạn |
|-----|---------|
| Xạ thủ | Mũi tên |
| Người dẫn đường | Lao |
| Người gác đường | Tên nỏ |
| Pháp sư | Cầu lửa |
| Thuật sĩ Cộng hưởng | Mảnh ánh sáng |
| Cung thủ Goblin (kẻ thù) | Mũi tên thô |
| Giáo đồ bóng tối (kẻ thù) | Cầu bóng tối |
| Rồng (kẻ thù) | Luồng lửa |

Đạn bay về phía mục tiêu sau khi được bắn ra và gây sát thương khi trúng. Mỗi loại được vẽ theo hướng nó bay: viên bay lên phía trên bản đồ được nhìn từ phía sau, viên bay ngang được nhìn từ bên cạnh.

## Tháp bắn tên

Tháp bắn tên là công trình phòng thủ tự động:

| Thuộc tính | Giá trị |
|------------|---------|
| Tầm tấn công | 20 ô |
| Sát thương cơ bản | 16 + 8 × (Lv − 1) |
| Tăng theo cấp | Tăng theo cấp độ |

Tháp bắn tên tự động tấn công kẻ thù gần nhất trong tầm.

## Phần thưởng kinh nghiệm

| Nguồn | XP |
|-------|-----|
| Mỗi đòn đánh (Nhỏ giọt) | 1/5 XP tiêu diệt |
| Tiêu diệt Slime | 10 XP |
| Tiêu diệt Goblin | 25 XP |
| Tiêu diệt Bộ xương | 40 XP |
| Tiêu diệt Zombie | 60 XP |
| Tiêu diệt Rồng | 150 XP |

:::note[XP nhỏ giọt]
Mỗi lần nhà phiêu lưu đánh trúng kẻ thù — dù bằng cận chiến hay đạn — họ nhận được 1/5 XP tiêu diệt của kẻ thù đó. Điều này đảm bảo nhà phiêu lưu kiếm được kinh nghiệm ngay cả khi không giết được mục tiêu.
:::

## AI chiến đấu

### Ưu tiên mục tiêu của kẻ thù

1. Nhà phiêu lưu đang chiến đấu (không hòa bình)
2. Thợ xây (hòa bình)
3. Công trình đe dọa như Tháp bắn tên
4. Lâu đài
5. Các công trình khác

Chất độc giữ thời gian còn lại, thời điểm gây sát thương tiếp theo và người được ghi công khi lưu. Độc của đạo tặc được bàn thờ hoặc nhà tắm thanh tẩy mà không mất lá chắn. Sau kháng khống chế cơ bản của trùm, khống chế lặp lại trong cửa sổ cố định 10 giây có thời lượng 100%, 50%, rồi 25%; lần sau vô hiệu tới hết cửa sổ. Áp dụng lại ngắn hơn không rút ngắn hiệu ứng đang có và không trì hoãn việc đặt lại. Kẻ địch thường không nhận miễn nhiễm này.

Nhiệm vụ có tối đa tám giai đoạn theo thứ tự với mục tiêu bắt buộc và tùy chọn. Giai đoạn hoàn tất và kết quả tùy chọn được lưu; thất bại mục tiêu phụ không chặn chiến thắng cơ bản. Địch và cứ điểm chỉ định phải thực sự chết: xóa mục tiêu còn sống không hoàn thành mục tiêu. Bảo vệ theo đơn vị hoặc công trình đồng minh ban đầu tới hết nhiệm vụ, không chấp nhận thay thế. Tác giả dùng danh tiếng, đợt địch hữu hạn và danh sách mục tiêu; tham chiếu thiếu bị từ chối trước khi chơi.

**Nhà giả kim · Hội giả kim** — 230 Vàng, HP 750, Lv.2 → 320, Lv.3 → 480. Tầm ném 8 ô. Ưu tiên chỉ giải độc cho đồng minh. Độc bán kính 2 ô, tối đa 8 kẻ địch trong 5 giây, 4 HP/giây. Tối đa 6 lọ, mỗi lọ 30 vàng tại chợ hoặc hội. Độc lên trùm có giới hạn; hết thuốc vẫn phóng kim.

## Đọc tiếp

- [Vì sao anh hùng rời nhóm?](../gameplay/adventurers.md)
- [Kẻ địch nào nguy hiểm hơn?](../gameplay/enemies.md)
- [Sao không ai nhận nhiệm vụ?](../gameplay/bounties.md)
- [Wayward Crown](../index.md)
