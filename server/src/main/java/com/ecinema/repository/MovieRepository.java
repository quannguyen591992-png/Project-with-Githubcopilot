package com.ecinema.repository;

import com.ecinema.entity.Movie;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
    Page<Movie> findByStatus(Movie.Status status, Pageable pageable);
    
    @Query("SELECT m FROM Movie m JOIN m.genres g WHERE g.id = :genreId")
    Page<Movie> findByGenreId(@Param("genreId") Long genreId, Pageable pageable);
    
    @Query("SELECT m FROM Movie m WHERE LOWER(m.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(m.originalTitle) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Movie> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);
    
    @Query("SELECT m FROM Movie m JOIN m.genres g WHERE g.id = :genreId AND m.status = :status")
    Page<Movie> findByGenreIdAndStatus(@Param("genreId") Long genreId, @Param("status") Movie.Status status, Pageable pageable);
    
    List<Movie> findByIsSeries(Boolean isSeries);
    
    Page<Movie> findByIsSeries(Boolean isSeries, Pageable pageable);
}
