package com.ecinema.service;

import com.ecinema.dto.ReviewDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ReviewService {
    Page<ReviewDto> getAllReviews(Pageable pageable);
    
    Page<ReviewDto> getReviewsByMovieId(Pageable pageable, Long movieId);
    
    ReviewDto getReviewById(Long id);
    
    ReviewDto createReview(ReviewDto reviewDto);
    
    ReviewDto updateReview(Long id, ReviewDto reviewDto);
    
    void deleteReview(Long id);
    
    Double getAverageRatingByMovieId(Long movieId);
    
    ReviewDto getUserReviewForMovie(Long movieId);
}
