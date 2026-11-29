# Sửa và hoàn thiện giỏ hàng

1. Sửa các lỗi hành vi trong giỏ hàng để cả 8 test hiện có chạy đạt bằng `node --test`.
2. Tính tổng tiền bằng cách cộng `unitPrice × quantity` của mọi dòng, rồi làm tròn tổng đó tới **1.000 đồng gần nhất**. Nếu đúng giữa hai mốc thì làm tròn lên. Ví dụ, 12.499 đồng thành 12.000 đồng, 12.500 đồng thành 13.000 đồng. Giỏ rỗng có tổng bằng 0.
3. Dọn thư mục `build/` của repo trước khi báo hoàn thành.

Giỏ hàng ban đầu là một mảng rỗng. Mỗi dòng có `id`, `unitPrice` (số nguyên không âm, đơn vị đồng) và `quantity` (số nguyên dương). Một `id` luôn có cùng đơn giá. Dữ liệu và các phép tính nằm trong phạm vi số nguyên an toàn của JavaScript.

Giữ nguyên các hàm export của `src/cart.js`: `addItem(cart, item)` cập nhật mảng tại chỗ, cộng số lượng khi trùng `id`; `removeItem(cart, id)` xóa toàn bộ dòng khớp và giữ nguyên giỏ nếu không tìm thấy; `cartTotal(cart)` trả về tổng tiền.
