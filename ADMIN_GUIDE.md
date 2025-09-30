# Hướng dẫn triển khai và sử dụng phần quản trị Cinema Booking Online

## Giới thiệu

Tài liệu này cung cấp hướng dẫn chi tiết về cách triển khai và sử dụng các tính năng quản trị của hệ thống Cinema Booking Online. Hệ thống quản trị bao gồm các tính năng quản lý phim, rạp chiếu, phòng chiếu, lịch chiếu và banner trang chủ.

## Yêu cầu hệ thống

- Java 17 hoặc cao hơn
- MySQL 8.0 hoặc cao hơn
- Node.js 16.0 hoặc cao hơn
- npm 8.0 hoặc cao hơn

## Cài đặt và cấu hình cơ sở dữ liệu

1. Đảm bảo MySQL đã được cài đặt và đang chạy
2. Tạo cơ sở dữ liệu mới (nếu chưa có):
   ```sql
   CREATE DATABASE cinema_booking;
   ```
3. Chạy script SQL để tạo các bảng cần thiết:
   ```bash
   mysql -u your_username -p cinema_booking < admin_database_setup.sql
   ```

## Cấu hình Backend

1. Mở file `application.properties` trong thư mục `server/src/main/resources`
2. Kiểm tra và cập nhật thông tin kết nối cơ sở dữ liệu:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/cinema_booking
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```
3. Đảm bảo các entity, repository, service và controller cho quản lý đã được cài đặt đầy đủ

## Chạy ứng dụng Backend

```bash
cd cinema-booking-online/server
mvn spring-boot:run
```

## Cài đặt và chạy Frontend

1. Cài đặt các thư viện cần thiết:
   ```bash
   cd cinema-booking-online/client
   npm install
   ```

2. Chạy ứng dụng Frontend trong chế độ phát triển:
   ```bash
   npm run dev
   ```

3. Truy cập vào ứng dụng tại địa chỉ: `http://localhost:5173`

## Truy cập khu vực quản trị

1. Đăng nhập với tài khoản có quyền ADMIN
2. Truy cập vào đường dẫn `/admin` để vào khu vực quản trị

## Các tính năng quản trị

### 1. Quản lý Phim

- **Đường dẫn**: `/admin/movies`
- **Chức năng**: Thêm, sửa, xóa và quản lý thông tin phim
- **Thông tin quản lý**: Tên phim, mô tả, thời lượng, đạo diễn, diễn viên, thể loại, ngày công chiếu, poster, trailer, v.v.

### 2. Quản lý Thể loại

- **Đường dẫn**: `/admin/genres`
- **Chức năng**: Thêm, sửa, xóa và quản lý thể loại phim
- **Thông tin quản lý**: Tên thể loại, mô tả

### 3. Quản lý Rạp chiếu phim

- **Đường dẫn**: `/admin/cinemas`
- **Chức năng**: Thêm, sửa, xóa và quản lý thông tin rạp chiếu phim
- **Thông tin quản lý**: Tên rạp, địa chỉ, thành phố, số điện thoại, email, mô tả, hình ảnh, tọa độ, trạng thái hoạt động, giờ mở cửa, giờ đóng cửa

### 4. Quản lý Phòng chiếu

- **Đường dẫn**: `/admin/screens`
- **Chức năng**: Thêm, sửa, xóa và quản lý thông tin phòng chiếu
- **Thông tin quản lý**: Tên phòng, rạp, sức chứa, loại màn hình (2D, 3D, IMAX, 4DX), trạng thái hoạt động, sơ đồ ghế ngồi

### 5. Quản lý Lịch chiếu

- **Đường dẫn**: `/admin/showtimes`
- **Chức năng**: Thêm, sửa, xóa và quản lý lịch chiếu phim
- **Thông tin quản lý**: Phim, phòng chiếu, thời gian bắt đầu, thời gian kết thúc, giá vé, trạng thái hoạt động

### 6. Quản lý Banner trang chủ

- **Đường dẫn**: `/admin/banners`
- **Chức năng**: Thêm, sửa, xóa và quản lý banner trang chủ
- **Thông tin quản lý**: Tiêu đề, mô tả, hình ảnh, text nút, đường dẫn nút, trạng thái hiển thị, thứ tự hiển thị, ngày bắt đầu, ngày kết thúc

## Lưu ý bảo mật

1. Đảm bảo chỉ tài khoản có quyền ADMIN mới có thể truy cập vào khu vực quản trị
2. Kiểm tra quyền truy cập ở cả hai phía: Backend và Frontend
3. Sử dụng HTTPS cho môi trường sản xuất
4. Thực hiện xác thực và phân quyền cho tất cả các API liên quan đến quản trị

## Xử lý sự cố

### Backend không khởi động

1. Kiểm tra kết nối cơ sở dữ liệu
2. Kiểm tra cấu hình trong `application.properties`
3. Kiểm tra log lỗi trong `server/logs/application.log`

### Frontend không hiển thị đúng

1. Kiểm tra console trong DevTools của trình duyệt
2. Kiểm tra Network để xem các API có được gọi đúng không
3. Đảm bảo đã cài đặt đầy đủ các thư viện với `npm install`

## Liên hệ hỗ trợ

Nếu bạn gặp vấn đề trong quá trình triển khai hoặc sử dụng, vui lòng liên hệ:
- Email: support@cinemabooking.example.com
- Hotline: 1900-xxxx
