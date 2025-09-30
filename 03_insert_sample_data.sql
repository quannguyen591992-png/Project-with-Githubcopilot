-- Script SQL để thêm dữ liệu mẫu

-- Thêm dữ liệu mẫu vào bảng CINEMAS
-- Chỉ sử dụng các cột cơ bản nhất, tránh lỗi column không tồn tại
INSERT INTO cinemas (name, address, city, description, active)
VALUES 
('Cinema Star Hà Nội', '89 Đường Láng, Đống Đa, Hà Nội', 'Hà Nội', 'Rạp chiếu phim 5 sao tại Hà Nội với công nghệ hiện đại', true),
('Cinema Star Đà Nẵng', '123 Nguyễn Văn Linh, Hải Châu, Đà Nẵng', 'Đà Nẵng', 'Rạp chiếu phim 5 sao tại Đà Nẵng với công nghệ hiện đại', true),
('Cinema Star Sài Gòn', '456 Nguyễn Huệ, Quận 1, TP.HCM', 'Hồ Chí Minh', 'Rạp chiếu phim 5 sao tại TP.HCM với công nghệ hiện đại', true);

-- Thêm dữ liệu mẫu vào bảng SCREENS
INSERT INTO screens (cinema_id, name, seats_capacity, screen_type, active)
VALUES 
(1, 'Phòng 1', 120, '2D', true),
(1, 'Phòng 2', 120, '3D', true),
(1, 'Phòng 3', 80, 'IMAX', true),
(2, 'Phòng 1', 150, '2D', true),
(2, 'Phòng 2', 150, '3D', true),
(3, 'Phòng 1', 200, '2D', true),
(3, 'Phòng 2', 200, '3D', true),
(3, 'Phòng 3', 100, 'IMAX', true),
(3, 'Phòng 4', 80, '4DX', true);

-- Thêm dữ liệu mẫu vào bảng BANNERS
INSERT INTO banners (title, description, image_url, button_text, button_link, active, display_order)
VALUES 
('Bom Tấn Mùa Hè 2025', 'Đặt vé ngay hôm nay để xem những bộ phim bom tấn mới nhất', 'https://via.placeholder.com/1200x500?text=Summer+Blockbusters', 'Đặt vé ngay', '/search?status=now_showing', true, 1),
('Khuyến Mãi Đặc Biệt', 'Giảm 30% cho tất cả các suất chiếu vào thứ 3 hàng tuần', 'https://via.placeholder.com/1200x500?text=Special+Promotion', 'Xem chi tiết', '/search?status=now_showing', true, 2),
('Phim Sắp Ra Mắt', 'Những tựa phim bom tấn sẽ công chiếu trong tháng tới', 'https://via.placeholder.com/1200x500?text=Coming+Soon', 'Khám phá ngay', '/search?status=coming_soon', true, 3);

-- Lưu ý: Dữ liệu cho bảng SHOWTIMES sẽ cần thêm movie_id từ bảng movies hiện có
-- Bạn có thể thêm sau khi đã có dữ liệu trong bảng movies
