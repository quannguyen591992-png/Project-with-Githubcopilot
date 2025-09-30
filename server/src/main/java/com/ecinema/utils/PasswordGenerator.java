package com.ecinema.utils;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Công cụ tiện ích để tạo mật khẩu đã mã hóa BCrypt
 * Sử dụng cho mục đích phát triển và khởi tạo dữ liệu mẫu
 */
public class PasswordGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String password = "Quan123@";
        String encodedPassword = encoder.encode(password);
        System.out.println("Encoded password: " + encodedPassword);
    }
    
    /**
     * Mã hóa một mật khẩu văn bản thuần túy thành chuỗi BCrypt
     * @param rawPassword Mật khẩu cần mã hóa
     * @return Chuỗi đã mã hóa
     */
    public static String encodePassword(String rawPassword) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        return encoder.encode(rawPassword);
    }
}
