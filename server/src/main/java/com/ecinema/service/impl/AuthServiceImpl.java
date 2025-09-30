package com.ecinema.service.impl;

import com.ecinema.dto.JwtResponseDto;
import com.ecinema.dto.LoginDto;
import com.ecinema.dto.UserRegistrationDto;
import com.ecinema.entity.RefreshToken;
import com.ecinema.entity.User;
import com.ecinema.exception.InvalidCredentialsException;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.exception.TokenRefreshException;
import com.ecinema.repository.RefreshTokenRepository;
import com.ecinema.repository.UserRepository;
import com.ecinema.security.JwtTokenProvider;
import com.ecinema.security.UserDetailsImpl;
import com.ecinema.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public ResponseEntity<?> register(UserRegistrationDto registrationDto) {
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Email is already in use");
            return ResponseEntity.badRequest().body(response);
        }

        if (userRepository.existsByUsername(registrationDto.getUsername())) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Username is already taken");
            return ResponseEntity.badRequest().body(response);
        }

        User user = new User();
        user.setUsername(registrationDto.getUsername());
        user.setEmail(registrationDto.getEmail());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        user.setFullName(registrationDto.getFullName());
        user.setPhone(registrationDto.getPhone());
        user.setRole(User.Role.USER); // Default role for new registrations
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());

        userRepository.save(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "User registered successfully");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @Override
    @Transactional
    public JwtResponseDto login(LoginDto loginDto) {
        if (loginDto.getEmail() == null || loginDto.getPassword() == null) {
            throw new InvalidCredentialsException("Email and password are required");
        }
        
        try {
            log.debug("Attempting login for email: {}", loginDto.getEmail());
            
            // Check if user exists
            userRepository.findByEmail(loginDto.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
            
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginDto.getEmail(), loginDto.getPassword())
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            
            String accessToken = jwtTokenProvider.generateToken(userDetails);
            RefreshToken refreshToken = createRefreshToken(userDetails.getId());
            
            // Get user role from authorities
            String role = userDetails.getAuthorities().stream()
                    .filter(auth -> auth.getAuthority().startsWith("ROLE_"))
                    .map(auth -> auth.getAuthority().substring(5)) // Remove "ROLE_" prefix
                    .findFirst()
                    .orElse("USER");

            log.info("User logged in successfully: {}", loginDto.getEmail());
            
            return JwtResponseDto.builder()
                    .accessToken(accessToken)
                    .refreshToken(refreshToken.getToken())
                    .tokenType("Bearer")
                    .id(userDetails.getId())
                    .username(userDetails.getUsername())
                    .email(userDetails.getUsername()) // UserDetailsImpl uses email as username
                    .role(role)
                    .build();
        } catch (BadCredentialsException e) {
            log.warn("Authentication failed for user {}: {}", loginDto.getEmail(), e.getMessage());
            throw new InvalidCredentialsException("Invalid email or password");
        } catch (InvalidCredentialsException e) {
            throw e;
        } catch (Exception e) {
            log.error("Unexpected error during login for {}: {}", loginDto.getEmail(), e.getMessage(), e);
            throw new RuntimeException("An error occurred during login");
        }
    }

    @Override
    @Transactional
    public JwtResponseDto refreshToken(String refreshToken) {
        return refreshTokenRepository.findByToken(refreshToken)
                .map(this::verifyRefreshTokenExpiration)
                .map(RefreshToken::getUser)
                .map(user -> {
                    String newAccessToken = jwtTokenProvider.generateToken(
                        UserDetailsImpl.build(user)
                    );
                    
                    return JwtResponseDto.builder()
                            .accessToken(newAccessToken)
                            .refreshToken(refreshToken)
                            .tokenType("Bearer")
                            .id(user.getId())
                            .username(user.getUsername())
                            .email(user.getEmail())
                            .role(user.getRole().name())
                            .build();
                })
                .orElseThrow(() -> new TokenRefreshException(refreshToken, "Refresh token not found!"));
    }

    @Override
    @Transactional
    public void logout(String refreshToken) {
        refreshTokenRepository.findByToken(refreshToken)
                .ifPresent(refreshTokenRepository::delete);
    }

    @Transactional
    private RefreshToken createRefreshToken(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        // Delete any existing refresh tokens for this user
        refreshTokenRepository.deleteByUser(user);

        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .token(UUID.randomUUID().toString())
                .expiryDate(LocalDateTime.now().plusSeconds(jwtTokenProvider.getRefreshTokenExpirationInSeconds()))
                .build();

        return refreshTokenRepository.save(refreshToken);
    }

    private RefreshToken verifyRefreshTokenExpiration(RefreshToken token) {
        if (token.getExpiryDate().isBefore(LocalDateTime.now())) {
            refreshTokenRepository.delete(token);
            throw new TokenRefreshException(token.getToken(), "Refresh token was expired!");
        }
        return token;
    }
}
