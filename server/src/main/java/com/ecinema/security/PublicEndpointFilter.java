package com.ecinema.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

/**
 * Filter tùy chỉnh để xử lý các endpoint công khai bằng cách đặt xác thực ẩn danh
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class PublicEndpointFilter extends OncePerRequestFilter {

    private static final List<String> PUBLIC_ENDPOINTS = List.of(
        "/api/public/**", 
        "/public/**"
    );

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain) 
            throws ServletException, IOException {
        
        String path = request.getRequestURI();
        
        // Nếu là endpoint công khai và chưa có xác thực, thiết lập AnonymousAuthenticationToken
        if (isPublicEndpoint(path) && SecurityContextHolder.getContext().getAuthentication() == null) {
            log.info("Setting anonymous authentication for public endpoint: {}", path);
            
            AnonymousAuthenticationToken anonymousAuth = new AnonymousAuthenticationToken(
                "anonymous-key",
                "anonymousUser",
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_ANONYMOUS"))
            );
            
            anonymousAuth.setAuthenticated(true);
            SecurityContextHolder.getContext().setAuthentication(anonymousAuth);
        }
        
        filterChain.doFilter(request, response);
    }
    
    private boolean isPublicEndpoint(String path) {
        return PUBLIC_ENDPOINTS.stream().anyMatch(endpoint -> {
            if (endpoint.endsWith("/**")) {
                String prefix = endpoint.substring(0, endpoint.length() - 3);
                return path.startsWith(prefix);
            }
            return path.equals(endpoint);
        });
    }
}
