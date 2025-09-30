package com.ecinema.service;

import com.ecinema.dto.EpisodeDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface EpisodeService {
    Page<EpisodeDto> getAllEpisodes(Pageable pageable);
    
    Page<EpisodeDto> getEpisodesByMovieId(Pageable pageable, Long movieId);
    
    EpisodeDto getEpisodeById(Long id);
    
    List<EpisodeDto> getEpisodesByMovieIdAndSeasonNumber(Long movieId, Integer seasonNumber);
    
    EpisodeDto createEpisode(EpisodeDto episodeDto);
    
    EpisodeDto updateEpisode(Long id, EpisodeDto episodeDto);
    
    void deleteEpisode(Long id);
}
