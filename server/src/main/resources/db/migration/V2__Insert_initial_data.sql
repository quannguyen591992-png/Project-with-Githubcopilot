-- Insert initial data for Cinema Booking System
-- Flyway migration V2__Insert_initial_data.sql

-- Insert default admin user (password: admin123)
INSERT INTO users (username, email, password, full_name, role) 
VALUES ('admin', 'admin@cinema.com', '$2a$10$EqKcp1WBKSCUQvPLQAHvNeOc9GlAYCnKVj.4.lU3UD5EEJVMRZn9.', 'Admin User', 'ADMIN');

-- Insert some default genres
INSERT INTO genres (name, description) VALUES 
('Action', 'Action-packed films with exciting sequences'),
('Comedy', 'Light-hearted films intended to be humorous'),
('Drama', 'Films with realistic characters, settings, and situations'),
('Horror', 'Films that seek to elicit fear or disgust in the audience'),
('Sci-Fi', 'Films with speculative, science-based themes'),
('Romance', 'Films that focus on romantic relationships'),
('Animation', 'Films using animation techniques'),
('Documentary', 'Non-fictional films meant to document reality'),
('Adventure', 'Films with exciting stories, often in exotic locations'),
('Fantasy', 'Films with magic or supernatural elements');

-- Insert sample cinemas
INSERT INTO cinemas (name, address, city, description, active)
VALUES 
('Cinema Star Hà Nội', '89 Đường Láng, Đống Đa, Hà Nội', 'Hà Nội', 'Rạp chiếu phim 5 sao tại Hà Nội với công nghệ hiện đại', true),
('Cinema Star Đà Nẵng', '123 Nguyễn Văn Linh, Hải Châu, Đà Nẵng', 'Đà Nẵng', 'Rạp chiếu phim 5 sao tại Đà Nẵng với công nghệ hiện đại', true),
('Cinema Star Sài Gòn', '456 Nguyễn Huệ, Quận 1, TP.HCM', 'Hồ Chí Minh', 'Rạp chiếu phim 5 sao tại TP.HCM với công nghệ hiện đại', true);

-- Insert sample screens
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

-- Insert sample banners
INSERT INTO banners (title, description, image_url, button_text, button_link, active, display_order)
VALUES 
('Bom Tấn Mùa Hè 2025', 'Đặt vé ngay hôm nay để xem những bộ phim bom tấn mới nhất', 'https://via.placeholder.com/1200x500?text=Summer+Blockbusters', 'Đặt vé ngay', '/search?status=now_showing', true, 1),
('Khuyến Mãi Đặc Biệt', 'Giảm 30% cho tất cả các suất chiếu vào thứ 3 hàng tuần', 'https://via.placeholder.com/1200x500?text=Special+Promotion', 'Xem chi tiết', '/search?status=now_showing', true, 2),
('Phim Sắp Ra Mắt', 'Những tựa phim bom tấn sẽ công chiếu trong tháng tới', 'https://via.placeholder.com/1200x500?text=Coming+Soon', 'Khám phá ngay', '/search?status=coming_soon', true, 3);

-- Insert sample home banners
INSERT INTO home_banners (title, description, image_url, button_text, button_link, display_order, active)
VALUES 
('Chào Mừng Đến Cinema Booking', 'Hệ thống đặt vé xem phim trực tuyến hàng đầu Việt Nam', 'https://via.placeholder.com/1200x600?text=Welcome+Cinema', 'Khám phá ngay', '/movies', 1, true),
('Công Nghệ Chiếu Phim Hiện Đại', 'Trải nghiệm xem phim với công nghệ âm thanh và hình ảnh tốt nhất', 'https://via.placeholder.com/1200x600?text=Modern+Technology', 'Tìm hiểu thêm', '/cinemas', 2, true);