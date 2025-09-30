package com.ecinema.service.impl;

import com.ecinema.dto.MovieDto;
import com.ecinema.entity.Movie;
import com.ecinema.entity.User;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.MovieMapper;
import com.ecinema.repository.MovieRepository;
import com.ecinema.repository.UserRepository;
import com.ecinema.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final MovieMapper movieMapper;

    @Override
    public Page<MovieDto> getUserFavorites(Pageable pageable) {
        User currentUser = getCurrentUser();
        Set<Movie> favorites = currentUser.getFavorites();
        
        // Chuyển đổi Set<Movie> thành List<MovieDto>
        Page<Movie> favoritesPage = new org.springframework.data.domain.PageImpl<>(
                favorites.stream().toList(), 
                pageable, 
                favorites.size());
        
        return favoritesPage.map(movieMapper::toDto);
    }

    @Override
    @Transactional
    public void addMovieToFavorites(Long movieId) {
        User user = getCurrentUser();
        Movie movie = movieRepository.findById(movieId)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", movieId.toString()));
        
        user.getFavorites().add(movie);
        userRepository.save(user);
    }

    @Override
    @Transactional
    public void removeMovieFromFavorites(Long movieId) {
        User user = getCurrentUser();
        Set<Movie> favorites = user.getFavorites();
        
        favorites.removeIf(movie -> movie.getId().equals(movieId));
        userRepository.save(user);
    }

    @Override
    public Page<MovieDto> getUserWatchlist(Pageable pageable) {
        User currentUser = getCurrentUser();
        Set<Movie> watchlist = currentUser.getWatchlist();
        
        // Chuyển đổi Set<Movie> thành List<MovieDto>
        Page<Movie> watchlistPage = new org.springframework.data.domain.PageImpl<>(
                watchlist.stream().toList(), 
                pageable, 
                watchlist.size());
        
        return watchlistPage.map(movieMapper::toDto);
    }

    @Override
    @Transactional
    public void addMovieToWatchlist(Long movieId) {
        User user = getCurrentUser();
        Movie movie = movieRepository.findById(movieId)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", movieId.toString()));
        
        user.getWatchlist().add(movie);
        userRepository.save(user);
    }

    @Override
    @Transactional
    public void removeMovieFromWatchlist(Long movieId) {
        User user = getCurrentUser();
        Set<Movie> watchlist = user.getWatchlist();
        
        watchlist.removeIf(movie -> movie.getId().equals(movieId));
        userRepository.save(user);
    }
    
    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        
        return userRepository.findByEmail(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", username));
    }
}
