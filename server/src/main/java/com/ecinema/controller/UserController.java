package com.ecinema.controller;

import com.ecinema.dto.MovieDto;
import com.ecinema.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PreAuthorize("hasRole('USER')")
    @GetMapping("/favorites")
    public ResponseEntity<Page<MovieDto>> getFavorites(
            @PageableDefault(size = 10, sort = "id", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(userService.getUserFavorites(pageable));
    }

    @PreAuthorize("hasRole('USER')")
    @PostMapping("/favorites/{movieId}")
    public ResponseEntity<Void> addToFavorites(@PathVariable Long movieId) {
        userService.addMovieToFavorites(movieId);
        return ResponseEntity.ok().build();
    }

    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/favorites/{movieId}")
    public ResponseEntity<Void> removeFromFavorites(@PathVariable Long movieId) {
        userService.removeMovieFromFavorites(movieId);
        return ResponseEntity.ok().build();
    }

    @PreAuthorize("hasRole('USER')")
    @GetMapping("/watchlist")
    public ResponseEntity<Page<MovieDto>> getWatchlist(
            @PageableDefault(size = 10, sort = "id", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(userService.getUserWatchlist(pageable));
    }

    @PreAuthorize("hasRole('USER')")
    @PostMapping("/watchlist/{movieId}")
    public ResponseEntity<Void> addToWatchlist(@PathVariable Long movieId) {
        userService.addMovieToWatchlist(movieId);
        return ResponseEntity.ok().build();
    }

    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/watchlist/{movieId}")
    public ResponseEntity<Void> removeFromWatchlist(@PathVariable Long movieId) {
        userService.removeMovieFromWatchlist(movieId);
        return ResponseEntity.ok().build();
    }
}
