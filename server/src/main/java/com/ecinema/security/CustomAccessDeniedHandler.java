package com.ecinema.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Xử lý các lỗi quyền truy cập (forbidden - 403) và trả về JSON
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class CustomAccessDeniedHandler implements AccessDeniedHandler {
    
    private final ObjectMapper objectMapper;

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException) 
            throws IOException, ServletException {
        
        // Lấy thông tin người dùng hiện tại để ghi log
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth != null ? auth.getName() : "unknown";
        
        log.error("Access denied for user {}: {}", username, accessDeniedException.getMessage());
        
        // Chuẩn bị response JSON
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now().toString());
        body.put("status", HttpStatus.FORBIDDEN.value());
        body.put("error", "Forbidden");
        body.put("message", "Không đủ quyền thực hiện hành động này: " + accessDeniedException.getMessage());
        body.put("path", request.getRequestURI());
        body.put("reason", "Yêu cầu bị từ chối bởi Spring Security");
        body.put("detail", "Endpoint yêu cầu quyền ROLE_ADMIN hoặc quyền tương ứng");
        
        if (auth != null) {
            body.put("user", auth.getName());
            body.put("authorities", auth.getAuthorities());
            body.put("authenticated", auth.isAuthenticated());
        }
        
        // Thiết lập header và status
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        
        // Ghi response
        objectMapper.writeValue(response.getOutputStream(), body);
    }
}
