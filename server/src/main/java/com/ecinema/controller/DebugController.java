package com.ecinema.controller;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Controller cho debug authentication information
 */
@RestController
@RequestMapping("/api/debug")
@RequiredArgsConstructor
@Slf4j
public class DebugController {

    @GetMapping("/whoami")
    public ResponseEntity<Map<String, Object>> whoami(HttpServletRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        Map<String, Object> response = new HashMap<>();
        
        response.put("requestURI", request.getRequestURI());
        response.put("method", request.getMethod());
        
        // Thông tin về người dùng và quyền
        if (auth != null) {
            response.put("authenticated", auth.isAuthenticated());
            response.put("principal", auth.getPrincipal().toString());
            response.put("name", auth.getName());
            response.put("authorities", auth.getAuthorities().stream()
                    .map(authority -> authority.getAuthority())
                    .collect(Collectors.toList()));
            response.put("details", auth.getDetails() != null ? auth.getDetails().toString() : null);
        } else {
            response.put("authenticated", false);
            response.put("principal", "N/A");
            response.put("error", "No authentication found");
        }
        
        // Headers
        Map<String, String> headers = new HashMap<>();
        request.getHeaderNames().asIterator().forEachRemaining(name -> 
            headers.put(name, request.getHeader(name))
        );
        response.put("headers", headers);
        
        // Cookies
        if (request.getCookies() != null) {
            Map<String, String> cookies = new HashMap<>();
            for (jakarta.servlet.http.Cookie cookie : request.getCookies()) {
                cookies.put(cookie.getName(), "Cookie exists (value hidden)");
            }
            response.put("cookies", cookies);
        }
        
        log.info("Debug whoami: {}", response);
        return ResponseEntity.ok(response);
    }
}
