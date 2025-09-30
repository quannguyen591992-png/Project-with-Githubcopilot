-- Thêm dữ liệu mẫu cho bảng SHOWTIMES
-- Chạy script này sau khi đã có dữ liệu trong bảng movies và screens

-- Xem danh sách các bộ phim hiện có
SELECT id, title FROM movies;

-- Xem danh sách các phòng chiếu hiện có
SELECT id, cinema_id, name, screen_type FROM screens;

-- Thêm dữ liệu mẫu vào bảng SHOWTIMES (thay đổi movie_id theo dữ liệu thực tế của bạn)
INSERT INTO showtimes (movie_id, screen_id, start_time, end_time, price, active)
VALUES 
-- Thay thế các giá trị movie_id bằng ID thực tế từ bảng movies của bạn
(1, 1, '2025-09-01 09:00:00', '2025-09-01 11:00:00', 90000, true),
(1, 2, '2025-09-01 13:30:00', '2025-09-01 15:30:00', 110000, true),
(2, 3, '2025-09-01 10:00:00', '2025-09-01 12:15:00', 150000, true),
(2, 4, '2025-09-01 15:00:00', '2025-09-01 17:15:00', 150000, true),
(3, 5, '2025-09-01 18:30:00', '2025-09-01 20:45:00', 120000, true),
(3, 6, '2025-09-01 21:00:00', '2025-09-01 23:15:00', 120000, true);

-- Thêm lịch chiếu cho ngày tiếp theo
INSERT INTO showtimes (movie_id, screen_id, start_time, end_time, price, active)
VALUES 
(1, 7, '2025-09-02 09:00:00', '2025-09-02 11:00:00', 90000, true),
(1, 8, '2025-09-02 13:30:00', '2025-09-02 15:30:00', 110000, true),
(2, 9, '2025-09-02 10:00:00', '2025-09-02 12:15:00', 150000, true),
(2, 1, '2025-09-02 15:00:00', '2025-09-02 17:15:00', 150000, true),
(3, 2, '2025-09-02 18:30:00', '2025-09-02 20:45:00', 120000, true),
(3, 3, '2025-09-02 21:00:00', '2025-09-02 23:15:00', 120000, true);
