import { Guide } from './types';

export const MOCK_GUIDES: Guide[] = [
  {
    id: '1',
    title: 'Hướng dẫn đăng ký tạm trú tại Đông Hà cho người mới',
    category: 'admin',
    content: `
# Hướng dẫn đăng ký tạm trú tại Đông Hà

Việc đăng ký tạm trú là bắt buộc đối với tất cả mọi người khi chuyển đến sinh sống tại một địa phương mới. Dưới đây là các bước cụ thể:

## 1. Hồ sơ cần chuẩn bị
- Tờ khai thay đổi thông tin cư trú (Mẫu CT01).
- Giấy tờ chứng minh chỗ ở hợp pháp (Hợp đồng thuê nhà, sổ đỏ...).
- Căn cước công dân (bản sao có chứng thực).

## 2. Nơi nộp hồ sơ
Bạn có thể nộp trực tiếp tại Công an phường/xã nơi bạn tạm trú hoặc nộp trực tuyến qua Cổng dịch vụ công quản lý cư trú.

## 3. Thời hạn giải quyết
Trong vòng 03 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ.
    `,
    authorId: 'admin',
    createdAt: '2026-03-01T10:00:00Z'
  },
  {
    id: '2',
    title: 'Top 5 quán bún hến ngon nhất Quảng Trị bạn phải thử',
    category: 'dining',
    content: `
# Top 5 quán bún hến ngon nhất Quảng Trị

Bún hến là món ăn đặc sản không thể bỏ qua khi đến với vùng đất lửa Quảng Trị.

1. **Quán Bún Hến Bà X**: Nổi tiếng với nước dùng đậm đà, hến tươi ngon.
2. **Bún Hến Mai Lĩnh**: Không gian thoáng mát, phục vụ nhanh.
3. **Quán Hến Xào - Bún Hến**: Đặc biệt với món hến xào xúc bánh tráng.
...
    `,
    authorId: 'local_expert',
    createdAt: '2026-03-05T08:30:00Z'
  },
  {
    id: '3',
    title: 'Kinh nghiệm thuê phòng trọ giá rẻ, an ninh tại Đông Hà',
    category: 'housing',
    content: `
# Kinh nghiệm thuê phòng trọ tại Đông Hà

Thuê phòng trọ là vấn đề đau đầu của nhiều sinh viên và người lao động mới đến.

- **Khu vực nên chọn**: Gần các trục đường chính như Hùng Vương, Lê Duẩn.
- **Giá cả**: Dao động từ 1.5tr - 3tr tùy diện tích.
- **Lưu ý**: Kiểm tra kỹ hợp đồng, tiền điện nước và an ninh khu vực.
    `,
    authorId: 'housing_expert',
    createdAt: '2026-03-10T15:45:00Z'
  }
];
