package com.ecinema.service;

import com.ecinema.dto.MovieDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

public interface MovieService {
    Page<MovieDto> getAllMovies(Pageable pageable, String status, Long genreId, String search);
    
    MovieDto getMovieById(Long id);
    
    MovieDto createMovie(MovieDto movieDto);
    
    MovieDto updateMovie(Long id, MovieDto movieDto);
    
    void deleteMovie(Long id);
    
    MovieDto uploadPoster(Long id, MultipartFile file);
    
    Page<MovieDto> getMoviesByStatus(Pageable pageable, String status);
    
    Page<MovieDto> getSeriesMovies(Pageable pageable);
}
