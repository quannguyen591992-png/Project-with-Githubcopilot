-- Complete MySQL Database Script for Cinema Booking System

-- Create the database
CREATE DATABASE IF NOT EXISTS cinema_booking;
USE cinema_booking;

-- Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Refresh Tokens Table
CREATE TABLE refresh_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    expiry_date TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Genre Table
CREATE TABLE genres (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Movies Table
CREATE TABLE movies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    original_title VARCHAR(255),
    description TEXT,
    poster_path VARCHAR(255),
    thumbnail_path VARCHAR(255),
    trailer_url VARCHAR(255),
    director VARCHAR(100),
    actors VARCHAR(255),
    release_date DATE,
    duration INT, -- in minutes
    country VARCHAR(50),
    language VARCHAR(50),
    age_rating VARCHAR(10),
    is_series BOOLEAN DEFAULT FALSE,
    status ENUM('COMING_SOON', 'NOW_SHOWING', 'ENDED') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Movie Genres (Many-to-Many relationship)
CREATE TABLE movie_genres (
    movie_id BIGINT NOT NULL,
    genre_id BIGINT NOT NULL,
    PRIMARY KEY (movie_id, genre_id),
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);

-- Episodes Table (for Series)
CREATE TABLE episodes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    movie_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    episode_number INT NOT NULL,
    season_number INT DEFAULT 1,
    video_url VARCHAR(255),
    duration INT, -- in minutes
    release_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- User Favorites
CREATE TABLE user_favorites (
    user_id BIGINT NOT NULL,
    movie_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, movie_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- User Watchlist
CREATE TABLE user_watchlist (
    user_id BIGINT NOT NULL,
    movie_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, movie_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- Reviews
CREATE TABLE reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    movie_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE (user_id, movie_id)
);

-- Cinemas (Rạp chiếu phim)
CREATE TABLE cinemas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    city VARCHAR(100) NOT NULL,
    description TEXT,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Screens (Phòng chiếu)
CREATE TABLE screens (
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

-- Showtimes (Lịch chiếu)
CREATE TABLE showtimes (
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

-- Banners (Banner trang chủ)
CREATE TABLE banners (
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

-- Create indexes for performance
CREATE INDEX idx_movies_title ON movies(title);
CREATE INDEX idx_movies_status ON movies(status);
CREATE INDEX idx_episodes_movie_id ON episodes(movie_id);
CREATE INDEX idx_reviews_movie_id ON reviews(movie_id);
CREATE INDEX idx_cinema_city ON cinemas(city);
CREATE INDEX idx_cinema_active ON cinemas(active);
CREATE INDEX idx_screen_cinema ON screens(cinema_id);
CREATE INDEX idx_screen_active ON screens(active);
CREATE INDEX idx_showtime_movie ON showtimes(movie_id);
CREATE INDEX idx_showtime_screen ON showtimes(screen_id);
CREATE INDEX idx_showtime_start_time ON showtimes(start_time);
CREATE INDEX idx_showtime_active ON showtimes(active);
CREATE INDEX idx_banner_active ON banners(active);
CREATE INDEX idx_banner_order ON banners(display_order);

-- Create flyway_schema_history table for Flyway
CREATE TABLE IF NOT EXISTS flyway_schema_history (
  installed_rank INT NOT NULL,
  version VARCHAR(50),
  description VARCHAR(200) NOT NULL,
  type VARCHAR(20) NOT NULL,
  script VARCHAR(1000) NOT NULL,
  checksum INT,
  installed_by VARCHAR(100) NOT NULL,
  installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  execution_time INT NOT NULL,
  success TINYINT(1) NOT NULL,
  PRIMARY KEY (installed_rank),
  INDEX flyway_schema_history_s_idx (success)
);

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

-- Create user for application connection
CREATE USER IF NOT EXISTS 'cinema_user'@'localhost' IDENTIFIED BY 'cinema_password';
CREATE USER IF NOT EXISTS 'cinema_user'@'%' IDENTIFIED BY 'cinema_password';
GRANT ALL PRIVILEGES ON cinema_booking.* TO 'cinema_user'@'localhost';
GRANT ALL PRIVILEGES ON cinema_booking.* TO 'cinema_user'@'%';
FLUSH PRIVILEGES;
