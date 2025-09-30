package com.ecinema.service;

import com.ecinema.dto.MovieDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {
    Page<MovieDto> getUserFavorites(Pageable pageable);
    
    void addMovieToFavorites(Long movieId);
    
    void removeMovieFromFavorites(Long movieId);
    
    Page<MovieDto> getUserWatchlist(Pageable pageable);
    
    void addMovieToWatchlist(Long movieId);
    
    void removeMovieFromWatchlist(Long movieId);
}
