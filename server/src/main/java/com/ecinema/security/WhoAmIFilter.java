package com.ecinema.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.lang.NonNull;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

/**
 * Filter để ghi log thông tin người dùng hiện tại cho mọi request
 */
@Component
@Slf4j
public class WhoAmIFilter extends OncePerRequestFilter {
    
    // Danh sách các endpoint cần quan tâm đặc biệt
    private static final List<String> IMPORTANT_ENDPOINTS = Arrays.asList(
        "/api/admin/", 
        "/api/hero",
        "/api/debug/whoami"
    );

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain)
            throws ServletException, IOException {
        
        String path = request.getRequestURI();
        boolean isImportant = IMPORTANT_ENDPOINTS.stream().anyMatch(path::contains);
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        // Log mức chi tiết hơn cho những endpoint quan trọng
        if (isImportant) {
            if (auth != null) {
                log.info("WhoAmI: User '{}' accessing {}", 
                        auth.getName(), 
                        path);
                log.info("WhoAmI: Authorities {}", 
                        auth.getAuthorities());
                log.info("WhoAmI: Is authenticated: {}", 
                        auth.isAuthenticated());
                log.debug("WhoAmI: Request details - Method: {}, RemoteAddr: {}", 
                        request.getMethod(), 
                        request.getRemoteAddr());
            } else {
                // Endpoint công khai, không cần cảnh báo
                if (path.equals("/api/hero")) {
                    log.info("WhoAmI: Public access to {}", path);
                } else {
                    log.warn("WhoAmI: No authentication found for request to {}", path);
                }
            }
        } else {
            // Log cơ bản cho mọi request khác
            if (auth != null) {
                log.debug("Request: {} {} - User: '{}', Auth: {}", 
                        request.getMethod(), 
                        path, 
                        auth.getName(), 
                        auth.isAuthenticated());
            } else {
                log.debug("Request: {} {} - No authentication", 
                        request.getMethod(), 
                        path);
            }
        }
        
        filterChain.doFilter(request, response);
    }
}
