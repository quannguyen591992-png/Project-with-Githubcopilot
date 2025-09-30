package com.ecinema.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Xử lý các lỗi xác thực (unauthorized - 401) và trả về JSON
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class CustomAuthenticationEntryPoint implements AuthenticationEntryPoint {
    
    private final ObjectMapper objectMapper;

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException) 
            throws IOException, ServletException {
        
        // Kiểm tra nếu đây là OPTIONS request, bỏ qua và trả về 200 OK
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            return;
        }
        
        // Kiểm tra xem có phải là endpoint công khai hay không
        String uri = request.getRequestURI();
        if (uri.startsWith("/api/hero") || uri.startsWith("/hero")) {
            // Cho phép truy cập mà không cần xác thực
            log.info("Allowing access to public endpoint: {}", uri);
            response.setStatus(HttpServletResponse.SC_OK);
            return;
        }
        
        log.error("Unauthorized error: {}", authException.getMessage());
        
        // Chuẩn bị response JSON
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now().toString());
        body.put("status", HttpStatus.UNAUTHORIZED.value());
        body.put("error", "Unauthorized");
        body.put("message", "Không có quyền truy cập: " + authException.getMessage());
        body.put("path", request.getRequestURI());
        
        // Thiết lập header và status
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        
        // Ghi response
        objectMapper.writeValue(response.getOutputStream(), body);
    }
}
