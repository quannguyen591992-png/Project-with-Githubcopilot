package com.ecinema.repository;

import com.ecinema.entity.Showtime;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ShowtimeRepository extends JpaRepository<Showtime, Long> {
    List<Showtime> findByMovieId(Long movieId);
    
    List<Showtime> findByScreenId(Long screenId);
    
    List<Showtime> findByScreenCinemaId(Long cinemaId);
    
    List<Showtime> findByStartTimeGreaterThanEqual(LocalDateTime date);
    
    List<Showtime> findByMovieIdAndStartTimeGreaterThanEqual(Long movieId, LocalDateTime date);
    
    @Query("SELECT s FROM Showtime s WHERE s.screen.cinema.id = :cinemaId " +
           "AND s.movie.id = :movieId AND s.startTime >= :date")
    List<Showtime> findByCinemaAndMovieAndDate(Long cinemaId, Long movieId, LocalDateTime date);
    
    @Query("SELECT s FROM Showtime s WHERE s.screen.id = :screenId " +
           "AND ((s.startTime BETWEEN :startTime AND :endTime) " +
           "OR (s.endTime BETWEEN :startTime AND :endTime) " +
           "OR (s.startTime <= :startTime AND s.endTime >= :endTime))")
    List<Showtime> findConflictingShowtimes(Long screenId, LocalDateTime startTime, LocalDateTime endTime);
}
