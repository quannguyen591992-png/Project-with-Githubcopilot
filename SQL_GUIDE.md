# Hướng dẫn chạy script SQL

Tôi đã chia nhỏ script SQL thành các phần khác nhau để giúp bạn chạy từng bước và tránh các lỗi như "Duplicate key name". Dưới đây là hướng dẫn chạy từng script:

## 1. Tạo các bảng

Chạy file `01_create_tables.sql` để tạo các bảng cần thiết:

```bash
mysql -u username -p database_name < 01_create_tables.sql
```

File này sẽ tạo các bảng: cinemas, screens, showtimes và banners.

## 2. Tạo các chỉ mục (có điều kiện)

File `02_create_indexes.sql` chứa các lệnh tạo chỉ mục kèm theo kiểm tra xem chỉ mục đã tồn tại hay chưa. File này sử dụng câu lệnh SQL phức tạp hơn nên nếu gặp lỗi, bạn có thể bỏ qua bước này (chỉ mục không ảnh hưởng đến dữ liệu):

```bash
mysql -u username -p database_name < 02_create_indexes.sql
```

## 3. Thêm dữ liệu mẫu cho cinemas, screens, banners

Chạy file `03_insert_sample_data.sql` để thêm dữ liệu mẫu:

```bash
mysql -u username -p database_name < 03_insert_sample_data.sql
```

## 4. Thêm dữ liệu mẫu cho showtimes

File `04_insert_showtimes.sql` chứa dữ liệu mẫu cho lịch chiếu, nhưng cần phải có dữ liệu movies đã tồn tại trong cơ sở dữ liệu. Trước khi chạy, bạn nên mở file này và sửa các giá trị movie_id theo ID thực tế của các bộ phim trong hệ thống của bạn:

```bash
mysql -u username -p database_name < 04_insert_showtimes.sql
```

## Lưu ý quan trọng

1. Thay thế `username` và `database_name` bằng tên người dùng và tên cơ sở dữ liệu của bạn.

2. Nếu bạn gặp lỗi khi chạy bất kỳ script nào, hãy kiểm tra lỗi và giải quyết theo từng trường hợp. Bạn có thể chọn chạy từng câu lệnh riêng lẻ thay vì chạy toàn bộ script.

3. Đối với script tạo chỉ mục, nếu bạn gặp lỗi, bạn có thể tạo thủ công các chỉ mục sau khi đã tạo các bảng và thêm dữ liệu.

4. Khi thêm dữ liệu mẫu cho showtimes, đảm bảo rằng các giá trị movie_id và screen_id đã tồn tại trong cơ sở dữ liệu của bạn.
