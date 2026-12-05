---
title: "Bản đồ và địa hình"
---

Bản đồ được nhìn từ trên xuống theo góc nghiêng, chia thành các ô hình thoi, và có nhiều loại địa hình.

---

## Thông số bản đồ

| Thuộc tính | Giá trị |
|------------|---------|
| Kích thước mặc định | 1000 x 1000 ô |
| Phạm vi điều chỉnh | 250 ~ 1000 ô |

---

## Các loại địa hình

| Địa hình | Đi qua được | Chi phí di chuyển | Địa thế | Kẻ thù sinh ra |
|----------|-------------|-------------------|---------------|----------------|
| **Đồng cỏ** | Có | 1 | Bằng phẳng | Chuột khổng lồ, Thổ phỉ, Harpy |
| **Rừng** | Có | 2 | Hơi nhô cao | Slime, Zombie, Sói dữ, Nhện khổng lồ, Giáo đồ bóng tối |
| **Núi** | Có | 3 | Cao | Goblin, Bộ xương, Rồng, Orc lực lưỡng, Cung thủ Goblin, Troll |
| **Nước** | Không | -- | Thấp | -- |
| **Thị trấn** | Có | 1 | Bằng phẳng | -- |
| **Đường** | Có | 1 | Bằng phẳng | -- |
| **Đầm lầy** | Có | 3 | Hơi trũng | -- |
| **Sa mạc** | Có | 2 | Hơi nhô cao | Oan hồn cát |
| **Bùn** | Có | 2 | Hơi trũng | -- |
| **Tuyết** | Có | 1 | Hơi nhô cao | Chuột khổng lồ, Thổ phỉ, Harpy |
| **Đồi** | Có | 1 | Nhô cao | Chuột khổng lồ, Thổ phỉ, Harpy |
| **Đất cằn** | Có | 2 | Hơi nhô cao | Oan hồn cát |
| **Đồng hoa** | Có | 1 | Bằng phẳng | Chuột khổng lồ, Thổ phỉ, Harpy |
| **Thảo nguyên** | Có | 1 | Bằng phẳng | Chuột khổng lồ, Thổ phỉ, Harpy |

:::tip[Chi phí di chuyển]
Số thấp hơn có nghĩa là di chuyển nhanh hơn. Đường và Thị trấn có chi phí di chuyển thấp nhất (1), trong khi Núi và Đầm lầy có chi phí cao nhất (3). Sử dụng đường đi tốt có thể cải thiện đáng kể hiệu quả di chuyển của nhà phiêu lưu.
:::

---

## Sương mù chiến tranh

Bản đồ có ba lớp khả kiến:

| Trạng thái | Trông thế nào | Mô tả |
|------------|---------|-------|
| **Chưa khám phá** | Tối hoàn toàn | Chưa từng được nhà phiêu lưu hay công trình nào nhìn thấy |
| **Đã khám phá** | Mờ tối | Đã nhìn thấy trước đó nhưng hiện không nằm trong tầm nhìn |
| **Đang nhìn thấy** | Sáng hoàn toàn | Hiện đang nằm trong tầm nhìn của nhà phiêu lưu hoặc công trình |

**Cái gì được vẽ ở đâu.** Những gì của bạn luôn được vẽ: công trình, anh hùng, dân làng, người thu thuế, đoàn buôn và cờ treo thưởng, kể cả trên vùng đất không ai nhìn thấy. Một hang ổ hay phế tích cổ được vẽ ngay khi bất kỳ phần nào của nó đã được nhìn thấy, và cứ thế ở lại. Từ đó các anh hùng cũng biết đến hang ổ ấy và có thể tự mình tấn công nó. Quái vật chỉ được vẽ khi có anh hùng nhìn thấy chúng. Các cổng của một khe nứt chiều không được vẽ thành những vòng sáng tím ngay khi vùng đất của chúng đã được nhìn thấy.

### Nguồn tầm nhìn

| Nguồn | Tầm nhìn |
|-------|----------|
| Lâu đài | 30 ô |
| Nhà phiêu lưu (cơ bản) | 8 ô |
| Pháp sư (tầm xa) | 12 ô |
| Xạ thủ (tầm xa) | 11 ô |
| Công trình phòng thủ (Tháp bắn tên) | 16 ô |
| Công trình thường | 7 ô |
| Căn cứ kẻ thù | 10 ô |

:::note[Tầm nhìn nhà phiêu lưu tầm xa]
Pháp sư và Xạ thủ nhìn xa đúng bằng tầm tấn công của mình (12 và 11 ô), nhờ đó người chơi thấy được mục tiêu đang bị tấn công.
:::

---

## Tạo bản đồ

Bản đồ Chế độ tự do được tạo ngẫu nhiên mỗi lần:

1. Địa hình được bố trí
2. Vùng đất được định độ cao: núi cao dần từ chân lên giữa dãy, đồi leo dần về phía dãy núi mà nó bao quanh, và sườn dốc được làm mượt, nên vùng cao trông như sườn dốc chứ không phải những bậc thang. Màn chơi có bản đồ không kèm độ cao riêng (phần hướng dẫn, vương quốc của bản Demo, các chuyến viễn chinh) cũng lấy độ cao từ địa hình theo cùng cách đó. Công trình dựng trên sườn dốc hay trên núi đứng trên nền được san phẳng ở độ cao trung bình của khu đất.
3. Lâu đài và khu vực Thị trấn của nó được đặt tại một điểm ngẫu nhiên trong nửa trung tâm bản đồ
4. Rương kho báu được rải khắp vùng hoang dã: 250 rương trên bản đồ 1000 × 1000 ô, ít hơn trên bản đồ nhỏ hơn theo tỉ lệ diện tích, không bao giờ dưới 10
5. Căn cứ kẻ thù được đặt xa Lâu đài

---

## Rương kho báu

| Thuộc tính | Giá trị |
|------------|---------|
| Số lượng ban đầu | 250 trên bản đồ 1000 × 1000, theo tỉ lệ trên bản đồ nhỏ hơn, ít nhất 10 |
| Phạm vi vàng | 20 ~ 55g |
| Vị trí | Khu vực đi qua được bên ngoài Thị trấn |

Nhà phiêu lưu tự động nhặt rương kho báu khi đi qua. Với kỹ năng nghiên cứu "Giác quan kho báu", số vàng được tăng thêm +50%. Rương đã mở vẫn nằm tại chỗ với nắp bật ra sau trong hai phút thời gian trò chơi, rồi biến mất. Nó không cản việc xây dựng, và công trình đặt đè lên sẽ dọn nó đi.
