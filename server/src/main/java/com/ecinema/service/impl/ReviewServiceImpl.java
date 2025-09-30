package com.ecinema.service.impl;

import com.ecinema.dto.ReviewDto;
import com.ecinema.entity.Movie;
import com.ecinema.entity.Review;
import com.ecinema.entity.User;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.ReviewMapper;
import com.ecinema.repository.MovieRepository;
import com.ecinema.repository.ReviewRepository;
import com.ecinema.repository.UserRepository;
import com.ecinema.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final ReviewMapper reviewMapper;

    @Override
    public Page<ReviewDto> getAllReviews(Pageable pageable) {
        return reviewRepository.findAll(pageable)
                .map(reviewMapper::toDto);
    }

    @Override
    public Page<ReviewDto> getReviewsByMovieId(Pageable pageable, Long movieId) {
        return reviewRepository.findByMovieId(movieId, pageable)
                .map(reviewMapper::toDto);
    }

    @Override
    public ReviewDto getReviewById(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        return reviewMapper.toDto(review);
    }

    @Override
    public ReviewDto createReview(ReviewDto reviewDto) {
        User user = userRepository.findById(reviewDto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", reviewDto.getUserId().toString()));

        Movie movie = movieRepository.findById(reviewDto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", reviewDto.getMovieId().toString()));

        Review review = new Review();
        review.setRating(reviewDto.getRating());
        review.setComment(reviewDto.getComment());
        review.setUser(user);
        review.setMovie(movie);
        
        Review savedReview = reviewRepository.save(review);
        return reviewMapper.toDto(savedReview);
    }

    @Override
    public ReviewDto updateReview(Long id, ReviewDto reviewDto) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        
        review.setRating(reviewDto.getRating());
        review.setComment(reviewDto.getComment());
        
        Review updatedReview = reviewRepository.save(review);
        return reviewMapper.toDto(updatedReview);
    }

    @Override
    public void deleteReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "id", id.toString()));
        reviewRepository.delete(review);
    }

    @Override
    public Double getAverageRatingByMovieId(Long movieId) {
        return reviewRepository.getAverageRatingByMovieId(movieId);
    }

    @Override
    public ReviewDto getUserReviewForMovie(Long movieId) {
        // Lấy người dùng hiện tại từ context bảo mật
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User", "username", username));
        
        Review review = reviewRepository.findByUserIdAndMovieId(user.getId(), movieId)
                .orElseThrow(() -> new ResourceNotFoundException("Review", "movieId", movieId.toString()));
        
        return reviewMapper.toDto(review);
    }
}
