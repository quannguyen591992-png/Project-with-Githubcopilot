package com.ecinema.config;

import com.ecinema.security.CustomAccessDeniedHandler;
import com.ecinema.security.CustomAuthenticationEntryPoint;
import com.ecinema.security.JwtAuthorizationFilter;
import com.ecinema.security.PublicEndpointFilter;
import com.ecinema.security.UserDetailsServiceImpl;
import com.ecinema.security.WhoAmIFilter;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.servlet.util.matcher.MvcRequestMatcher;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.servlet.handler.HandlerMappingIntrospector;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
@Slf4j
public class SecurityConfig {

    private final UserDetailsServiceImpl userDetailsService;
    private final JwtAuthorizationFilter jwtAuthorizationFilter;
    private final WhoAmIFilter whoAmIFilter;
    private final PublicEndpointFilter publicEndpointFilter;
    private final CustomAuthenticationEntryPoint authenticationEntryPoint;
    private final CustomAccessDeniedHandler accessDeniedHandler;
    
    @Value("${spring.profiles.active:jwt}")
    private String activeProfile;

    /**
     * Phương án A: JWT Stateless (tắt CSRF)
     * Phù hợp cho API và development
     */
    @Bean
    @Profile("jwt")
    public SecurityFilterChain jwtSecurityFilterChain(HttpSecurity http, HandlerMappingIntrospector introspector) throws Exception {
        log.info("Configuring JWT stateless security filter chain");
        
        MvcRequestMatcher.Builder mvcMatcherBuilder = new MvcRequestMatcher.Builder(introspector);

        return http
                .csrf(csrf -> csrf
                    .disable() // Vô hiệu hóa CSRF cho JWT stateless
                )
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authorizeHttpRequests(auth -> auth
                        // Cho phép OPTIONS cho tất cả các endpoint
                        .requestMatchers(new AntPathRequestMatcher("/**", "OPTIONS")).permitAll()
                        // Cho phép truy cập tự do vào các endpoint công khai
                        .requestMatchers(
                            mvcMatcherBuilder.pattern("/auth/**"),
                            mvcMatcherBuilder.pattern("/public/**"),
                            mvcMatcherBuilder.pattern("/api-docs/**"),
                            mvcMatcherBuilder.pattern("/swagger-ui/**"),
                            mvcMatcherBuilder.pattern("/health/**")
                        ).permitAll()
                        // Cho phép truy cập tự do vào endpoint debug
                        .requestMatchers(
                            mvcMatcherBuilder.pattern("/debug/**"),
                            mvcMatcherBuilder.pattern("/api/debug/**")
                        ).permitAll()
                        // Cho phép truy cập H2 console
                        .requestMatchers(new AntPathRequestMatcher("/h2-console/**")).permitAll()
                        // Chỉ cho phép ADMIN truy cập vào các API admin
                        .requestMatchers(mvcMatcherBuilder.pattern("/api/admin/**")).hasRole("ADMIN")
                        // Các request khác cần xác thực
                        .anyRequest().authenticated()
                )
                .headers(headers -> headers
                    .frameOptions(frameOptions -> frameOptions.disable())) // Disable X-Frame-Options for H2 console
                .anonymous(anonymous -> anonymous
                    .principal("anonymousUser")
                    .authorities("ROLE_ANONYMOUS")
                    .key("anonymous") // Thêm key cho anonymous authentication
                )
                .exceptionHandling(exceptions -> exceptions
                    .authenticationEntryPoint(authenticationEntryPoint)
                    .accessDeniedHandler(accessDeniedHandler)
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider())
                // Thêm filter public endpoint để xử lý các endpoint công khai
                .addFilterBefore(publicEndpointFilter, UsernamePasswordAuthenticationFilter.class)
                // Thêm filter để ghi log thông tin xác thực
                .addFilterBefore(whoAmIFilter, UsernamePasswordAuthenticationFilter.class)
                // Thêm filter JWT
                .addFilterBefore(jwtAuthorizationFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
    
    /**
     * Phương án B: Cookie Session với CSRF
     * Phù hợp cho web app tích hợp
     */
    @Bean
    @Profile("session")
    public SecurityFilterChain sessionSecurityFilterChain(HttpSecurity http) throws Exception {
        log.info("Configuring cookie session security filter chain");
        
        return http
                .csrf(csrf -> csrf
                    .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                )
                .cors(cors -> cors.configurationSource(corsSessionConfigurationSource()))
                .authorizeHttpRequests(auth -> auth
                        // Cho phép truy cập tự do vào các endpoint công khai
                        .requestMatchers("/auth/**", "/public/**", "/api-docs/**", "/swagger-ui/**").permitAll()
                        // Cho phép truy cập tự do vào endpoint debug
                        .requestMatchers("/api/debug/**").permitAll()
                        // Chỉ cho phép ADMIN truy cập vào các API admin
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        // Các request khác cần xác thực
                        .anyRequest().authenticated()
                )
                .anonymous(anonymous -> anonymous
                    .principal("anonymousUser")
                    .authorities("ROLE_ANONYMOUS")
                    .key("anonymous") 
                )
                .exceptionHandling(exceptions -> exceptions
                    .authenticationEntryPoint(authenticationEntryPoint)
                    .accessDeniedHandler(accessDeniedHandler)
                )
                // Sử dụng session
                .sessionManagement(session -> session
                    .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                )
                .authenticationProvider(authenticationProvider())
                // Thêm filter để ghi log thông tin xác thực
                .addFilterBefore(whoAmIFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authenticationProvider = new DaoAuthenticationProvider();
        authenticationProvider.setUserDetailsService(userDetailsService);
        authenticationProvider.setPasswordEncoder(passwordEncoder());
        return authenticationProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList(
            "http://localhost:3000", 
            "http://localhost:5173", 
            "http://localhost:5174", 
            "http://localhost:5175", 
            "http://localhost:5176", 
            "http://localhost:5177",
            "http://localhost:5178",
            "http://localhost:5179",
            "http://localhost",
            "http://127.0.0.1:3000",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:5174",
            "http://127.0.0.1:5175",
            "http://127.0.0.1:5176",
            "http://127.0.0.1:5177",
            "http://127.0.0.1:5178",
            "http://127.0.0.1:5179",
            "http://127.0.0.1",
            "http://client:3000"
        ));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "X-Requested-With", "Cache-Control", "X-XSRF-TOKEN"));
        configuration.setExposedHeaders(Arrays.asList("Authorization"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L); // Cache CORS config for 1 hour
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
    
    @Bean
    public CorsConfigurationSource corsSessionConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://client:3000"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "X-Requested-With", "Cache-Control", "X-XSRF-TOKEN"));
        configuration.setExposedHeaders(Arrays.asList("X-XSRF-TOKEN"));
        configuration.setAllowCredentials(true); // Bắt buộc cho cookie session
        configuration.setMaxAge(3600L); // Cache CORS config for 1 hour
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
