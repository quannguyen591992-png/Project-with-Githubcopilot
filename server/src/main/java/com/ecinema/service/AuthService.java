package com.ecinema.service;

import com.ecinema.dto.JwtResponseDto;
import com.ecinema.dto.LoginDto;
import com.ecinema.dto.UserRegistrationDto;
import org.springframework.http.ResponseEntity;

public interface AuthService {
    ResponseEntity<?> register(UserRegistrationDto registrationDto);
    
    JwtResponseDto login(LoginDto loginDto);
    
    JwtResponseDto refreshToken(String refreshToken);
    
    void logout(String refreshToken);
}
