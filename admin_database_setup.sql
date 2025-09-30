-- Script SQL để tạo bảng quản lý rạp chiếu phim, phòng chiếu, lịch chiếu và banner

-- Tạo bảng CINEMAS (Rạp chiếu phim)
CREATE TABLE IF NOT EXISTS cinemas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    city VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20),
    email VARCHAR(100),
    description TEXT,
    image_url VARCHAR(500),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    active BOOLEAN DEFAULT TRUE,
    opening_time TIME,
    closing_time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tạo bảng SCREENS (Phòng chiếu)
CREATE TABLE IF NOT EXISTS screens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cinema_id BIGINT NOT NULL,
    name VARCHAR(100) NOT NULL,
    seats_capacity INT NOT NULL,
    screen_type VARCHAR(50) NOT NULL, -- 2D, 3D, IMAX, 4DX, etc.
    active BOOLEAN DEFAULT TRUE,
    seating_arrangement JSON, -- Cấu trúc ghế ngồi dạng JSON
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (cinema_id) REFERENCES cinemas(id) ON DELETE CASCADE
);

-- Tạo bảng SHOWTIMES (Lịch chiếu)
CREATE TABLE IF NOT EXISTS showtimes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    movie_id BIGINT NOT NULL,
    screen_id BIGINT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (screen_id) REFERENCES screens(id) ON DELETE CASCADE
);

-- Tạo bảng BANNERS (Banner trang chủ)
CREATE TABLE IF NOT EXISTS banners (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500) NOT NULL,
    button_text VARCHAR(100),
    button_link VARCHAR(500),
    active BOOLEAN DEFAULT TRUE,
    display_order INT DEFAULT 0,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tạo các chỉ mục (indexes) để tối ưu hiệu suất truy vấn
-- Cú pháp IF EXISTS không được hỗ trợ trong một số phiên bản MySQL, nên chúng ta sẽ thử tạo chỉ mục trực tiếp
-- và bỏ qua lỗi nếu chỉ mục đã tồn tại

-- Tạo chỉ mục cho bảng CINEMAS nếu chưa tồn tại
CREATE INDEX idx_cinema_city ON cinemas (city);
CREATE INDEX idx_cinema_active ON cinemas (active);

-- Tạo chỉ mục cho bảng SCREENS nếu chưa tồn tại  
CREATE INDEX idx_screen_cinema ON screens (cinema_id);
CREATE INDEX idx_screen_active ON screens (active);

-- Tạo chỉ mục cho bảng SHOWTIMES nếu chưa tồn tại
CREATE INDEX idx_showtime_movie ON showtimes (movie_id);
CREATE INDEX idx_showtime_screen ON showtimes (screen_id);
CREATE INDEX idx_showtime_start_time ON showtimes (start_time);
CREATE INDEX idx_showtime_active ON showtimes (active);

-- Tạo chỉ mục cho bảng BANNERS nếu chưa tồn tại
CREATE INDEX idx_banner_active ON banners (active);
CREATE INDEX idx_banner_order ON banners (display_order);

-- Thêm dữ liệu mẫu vào bảng CINEMAS
INSERT INTO cinemas (name, address, city, phone_number, email, description, image_url, active)
VALUES 
('Cinema Star Hà Nội', '89 Đường Láng, Đống Đa, Hà Nội', 'Hà Nội', '0123456789', 'cinemastar.hanoi@example.com', 'Rạp chiếu phim 5 sao tại Hà Nội với công nghệ hiện đại', 'https://via.placeholder.com/500x300?text=Cinema+Star+Hanoi', true),
('Cinema Star Đà Nẵng', '123 Nguyễn Văn Linh, Hải Châu, Đà Nẵng', 'Đà Nẵng', '0123456790', 'cinemastar.danang@example.com', 'Rạp chiếu phim 5 sao tại Đà Nẵng với công nghệ hiện đại', 'https://via.placeholder.com/500x300?text=Cinema+Star+Danang', true),
('Cinema Star Sài Gòn', '456 Nguyễn Huệ, Quận 1, TP.HCM', 'Hồ Chí Minh', '0123456791', 'cinemastar.saigon@example.com', 'Rạp chiếu phim 5 sao tại TP.HCM với công nghệ hiện đại', 'https://via.placeholder.com/500x300?text=Cinema+Star+Saigon', true);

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
-- Bạn có thể thêm vào sau khi đã có dữ liệu trong bảng movies
