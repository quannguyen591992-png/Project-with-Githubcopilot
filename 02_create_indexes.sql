-- Script SQL để tạo chỉ mục (indexes)

-- Kiểm tra và tạo chỉ mục cho bảng CINEMAS
SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'cinemas' AND index_name = 'idx_cinema_city';
SET @create_index = CONCAT('CREATE INDEX idx_cinema_city ON cinemas (city)');
PREPARE stmt FROM @create_index;
-- Chỉ tạo nếu chưa tồn tại
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'cinemas' AND index_name = 'idx_cinema_active';
SET @create_index = CONCAT('CREATE INDEX idx_cinema_active ON cinemas (active)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

-- Kiểm tra và tạo chỉ mục cho bảng SCREENS
SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'screens' AND index_name = 'idx_screen_cinema';
SET @create_index = CONCAT('CREATE INDEX idx_screen_cinema ON screens (cinema_id)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'screens' AND index_name = 'idx_screen_active';
SET @create_index = CONCAT('CREATE INDEX idx_screen_active ON screens (active)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

-- Kiểm tra và tạo chỉ mục cho bảng SHOWTIMES
SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'showtimes' AND index_name = 'idx_showtime_movie';
SET @create_index = CONCAT('CREATE INDEX idx_showtime_movie ON showtimes (movie_id)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'showtimes' AND index_name = 'idx_showtime_screen';
SET @create_index = CONCAT('CREATE INDEX idx_showtime_screen ON showtimes (screen_id)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'showtimes' AND index_name = 'idx_showtime_start_time';
SET @create_index = CONCAT('CREATE INDEX idx_showtime_start_time ON showtimes (start_time)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'showtimes' AND index_name = 'idx_showtime_active';
SET @create_index = CONCAT('CREATE INDEX idx_showtime_active ON showtimes (active)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

-- Kiểm tra và tạo chỉ mục cho bảng BANNERS
SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'banners' AND index_name = 'idx_banner_active';
SET @create_index = CONCAT('CREATE INDEX idx_banner_active ON banners (active)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;

SELECT COUNT(*) INTO @index_exists FROM information_schema.statistics 
WHERE table_schema = DATABASE() AND table_name = 'banners' AND index_name = 'idx_banner_order';
SET @create_index = CONCAT('CREATE INDEX idx_banner_order ON banners (display_order)');
PREPARE stmt FROM @create_index;
SELECT IF(@index_exists = 0, 'EXECUTE stmt', 'SELECT "Index already exists"') INTO @exec_stmt;
PREPARE exec_stmt FROM @exec_stmt;
EXECUTE exec_stmt;
DEALLOCATE PREPARE exec_stmt;
DEALLOCATE PREPARE stmt;
