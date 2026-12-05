---
title: "Hệ thống chiến đấu"
---

Chiến đấu hoàn toàn tự động. Nhà phiêu lưu và kẻ thù giao chiến bất cứ khi nào họ ở trong tầm tấn công của nhau.

---

## Luồng chiến đấu

1. **Phát hiện** — Nhà phiêu lưu phát hiện kẻ thù trong tầm nhìn (nó quan sát xung quanh vài lần mỗi giây)
2. **Tiếp cận** — Nếu kẻ thù trong tầm nhìn nhưng ngoài tầm tấn công, nhà phiêu lưu truy đuổi
3. **Tấn công** — Khi ở trong tầm tấn công, cả hai bên bắt đầu chiến đấu
4. **Giải quyết** — Đòn đánh trúng mỗi giây một lần

---

## Tính toán sát thương

### Nhà phiêu lưu tấn công kẻ thù

| Loại | Sát thương |
|------|---------------------|
| Cận chiến | Gấp đôi tấn công của nó (ATK × 2) |
| Tầm xa | Tấn công của nó (ATK), do đạn mang đi |

### Kẻ thù tấn công nhà phiêu lưu

Sát thương = (ATK của kẻ thù + ngẫu nhiên từ 0 đến 2) × 2

### Phòng thủ

Sát thương nhận vào = sát thương trừ đi DEF của mục tiêu, nhưng luôn ít nhất là 1

### Né tránh

| Nguồn | Tỷ lệ né |
|-------|----------|
| Né tránh cơ bản của nhà phiêu lưu | 10% + 1% × AGI (≤ 70%) |
| Né tránh cơ bản kẻ thù | 5% |
| Kỹ năng "Né tránh" Xạ thủ | +15% |
| Kẻ trộm: Né tránh | +10% |
| Kẻ trộm: Vũ điệu bóng tối | +18% |
| Xạ thủ: Phá Phong | +25% |
| Nhà thám hiểm đang bỏ chạy | ít nhất 60% (dùng tỉ lệ của chính họ nếu cao hơn) |

---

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

---

## Tháp bắn tên

Tháp bắn tên là công trình phòng thủ tự động:

| Thuộc tính | Giá trị |
|------------|---------|
| Tầm tấn công | 20 ô |
| Sát thương cơ bản | 16 + 8 × (Lv − 1) |
| Tăng theo cấp | Tăng theo cấp độ |

Tháp bắn tên tự động tấn công kẻ thù gần nhất trong tầm.

---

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

---

## AI chiến đấu

### Điều kiện bỏ chạy của nhà phiêu lưu

- Dưới 30% máu
- Xác suất bỏ chạy bị ảnh hưởng bởi đặc điểm tính cách An toàn
- Tên trộm đang đi cướp hoặc đang cướp một thành trì sẽ so sánh mọi quái vật trong tầm nhìn (và quanh thành trì) với sức mạnh của mình; nếu thấy không thắng được, nó bỏ vàng và bỏ chạy
- Anh hùng đang giao chiến sẽ không tìm cách trộm: chừng nào trận đánh chưa xong, nó không bắt đầu vụ trộm nào và không lấy vàng. Vụ trộm đang làm dở được tạm gác, đánh xong nó mới cân nhắc lại xem có dám làm tiếp không

### Sử dụng thuốc

| Điều kiện | Hành vi |
|-----------|---------|
| HP < 30% | Sử dụng thuốc khẩn cấp |
| HP < 50% | Sử dụng thuốc |

### Ưu tiên mục tiêu của kẻ thù

1. Nhà phiêu lưu đang chiến đấu (không hòa bình)
2. Thợ xây (hòa bình)
3. Công trình đe dọa như Tháp bắn tên
4. Lâu đài
5. Các công trình khác

Chất độc giữ thời gian còn lại, thời điểm gây sát thương tiếp theo và người được ghi công khi lưu. Độc của đạo tặc được bàn thờ hoặc nhà tắm thanh tẩy mà không mất lá chắn. Sau kháng khống chế cơ bản của trùm, khống chế lặp lại trong cửa sổ cố định 10 giây có thời lượng 100%, 50%, rồi 25%; lần sau vô hiệu tới hết cửa sổ. Áp dụng lại ngắn hơn không rút ngắn hiệu ứng đang có và không trì hoãn việc đặt lại. Kẻ địch thường không nhận miễn nhiễm này.

Nhiệm vụ có tối đa tám giai đoạn theo thứ tự với mục tiêu bắt buộc và tùy chọn. Giai đoạn hoàn tất và kết quả tùy chọn được lưu; thất bại mục tiêu phụ không chặn chiến thắng cơ bản. Địch và cứ điểm chỉ định phải thực sự chết: xóa mục tiêu còn sống không hoàn thành mục tiêu. Bảo vệ theo đơn vị hoặc công trình đồng minh ban đầu tới hết nhiệm vụ, không chấp nhận thay thế. Tác giả dùng danh tiếng, đợt địch hữu hạn và danh sách mục tiêu; tham chiếu thiếu bị từ chối trước khi chơi.

**Nhà giả kim · Hội giả kim** — 230 Vàng, HP 750, Lv.2 → 320, Lv.3 → 480. Tầm ném 8 ô. Ưu tiên chỉ giải độc cho đồng minh. Độc bán kính 2 ô, tối đa 8 kẻ địch trong 5 giây, 4 HP/giây. Tối đa 6 lọ, mỗi lọ 30 vàng tại chợ hoặc hội. Độc lên trùm có giới hạn; hết thuốc vẫn phóng kim.
