package com.ecinema.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/**
 * Controller to provide health check endpoints
 */
@RestController
@RequestMapping({"/api/health", "/health"})
public class HealthController {

    @GetMapping({"", "/"})
    public ResponseEntity<?> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("message", "Server is running");
        response.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/details")
    public ResponseEntity<?> details() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("server", "Spring Boot");
        response.put("version", "3.1.4");
        response.put("java", System.getProperty("java.version"));
        response.put("os", System.getProperty("os.name"));
        response.put("timestamp", System.currentTimeMillis());
        
        // Add runtime details
        Runtime runtime = Runtime.getRuntime();
        Map<String, Object> memory = new HashMap<>();
        memory.put("total", runtime.totalMemory());
        memory.put("free", runtime.freeMemory());
        memory.put("max", runtime.maxMemory());
        response.put("memory", memory);
        
        return ResponseEntity.ok(response);
    }
}
