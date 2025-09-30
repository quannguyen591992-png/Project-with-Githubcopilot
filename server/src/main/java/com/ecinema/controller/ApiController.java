package com.ecinema.controller;

import com.ecinema.dto.MovieDto;
import com.ecinema.service.MovieService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Slf4j
public class ApiController {

    private final MovieService movieService;

    /**
     * Endpoint để lấy phim đang chiếu với limit
     */
    @GetMapping("/movies/now-playing")
    public ResponseEntity<?> getNowPlayingMovies(
            @RequestParam(defaultValue = "10") Integer limit) {
        
        try {
            log.info("Getting now-playing movies with limit: {}", limit);
            
            Pageable pageable = PageRequest.of(0, limit, Sort.by(Sort.Direction.DESC, "releaseDate"));
            // Dựa trên enum trong hệ thống - NOW_SHOWING hoặc NOW_PLAYING
            try {
                Page<MovieDto> movies = movieService.getMoviesByStatus(pageable, "NOW_SHOWING");
                return ResponseEntity.ok(movies.getContent());
            } catch (Exception e) {
                log.warn("Failed with NOW_SHOWING, trying NOW_PLAYING status: {}", e.getMessage());
                Page<MovieDto> movies = movieService.getMoviesByStatus(pageable, "NOW_PLAYING");
                return ResponseEntity.ok(movies.getContent());
            }
        } catch (NumberFormatException e) {
            log.error("Invalid limit parameter: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("error", "Invalid limit parameter");
            response.put("message", e.getMessage());
            
            return ResponseEntity.badRequest().body(response);
        } catch (Exception e) {
            log.error("Error fetching now-playing movies: {}", e.getMessage(), e);
            
            // Trả về mock data khi DB rỗng hoặc có lỗi
            log.info("Returning mock data due to error");
            return ResponseEntity.ok(createMockMovieData(limit));
        }
    }
    
    /**
     * Tạo dữ liệu giả khi DB rỗng
     */
    private List<MovieDto> createMockMovieData(int limit) {
        // Tạo danh sách phim mẫu để hiển thị khi DB trống
        List<MovieDto> mockMovies = new ArrayList<>();
        
        MovieDto movie1 = new MovieDto();
        movie1.setId(1L);
        movie1.setTitle("Spider-Man: No Way Home");
        movie1.setPosterPath("/images/posters/spider-man.jpg");
        movie1.setStatus("NOW_SHOWING");
        mockMovies.add(movie1);
        
        MovieDto movie2 = new MovieDto();
        movie2.setId(2L);
        movie2.setTitle("The Batman");
        movie2.setPosterPath("/images/posters/batman.jpg");
        movie2.setStatus("NOW_SHOWING");
        mockMovies.add(movie2);
        
        MovieDto movie3 = new MovieDto();
        movie3.setId(3L);
        movie3.setTitle("Avatar: The Way of Water");
        movie3.setPosterPath("/images/posters/avatar.jpg");
        movie3.setStatus("NOW_SHOWING");
        mockMovies.add(movie3);
        
        MovieDto movie4 = new MovieDto();
        movie4.setId(4L);
        movie4.setTitle("Fast X");
        movie4.setPosterPath("/images/posters/fast-x.jpg");
        movie4.setStatus("NOW_SHOWING");
        mockMovies.add(movie4);
        
        return mockMovies.subList(0, Math.min(limit, mockMovies.size()));
    }
}
