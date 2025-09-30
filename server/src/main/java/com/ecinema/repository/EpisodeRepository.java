package com.ecinema.repository;

import com.ecinema.entity.Episode;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EpisodeRepository extends JpaRepository<Episode, Long> {
    List<Episode> findByMovieIdOrderBySeasonNumberAscEpisodeNumberAsc(Long movieId);
    
    Page<Episode> findByMovieId(Long movieId, Pageable pageable);
    
    List<Episode> findByMovieIdAndSeasonNumber(Long movieId, Integer seasonNumber);
}
