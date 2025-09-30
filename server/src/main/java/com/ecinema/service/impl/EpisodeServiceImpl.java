package com.ecinema.service.impl;

import com.ecinema.dto.EpisodeDto;
import com.ecinema.entity.Episode;
import com.ecinema.entity.Movie;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.EpisodeMapper;
import com.ecinema.repository.EpisodeRepository;
import com.ecinema.repository.MovieRepository;
import com.ecinema.service.EpisodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EpisodeServiceImpl implements EpisodeService {

    private final EpisodeRepository episodeRepository;
    private final MovieRepository movieRepository;
    private final EpisodeMapper episodeMapper;

    @Override
    public Page<EpisodeDto> getAllEpisodes(Pageable pageable) {
        return episodeRepository.findAll(pageable)
                .map(episodeMapper::toDto);
    }

    @Override
    public Page<EpisodeDto> getEpisodesByMovieId(Pageable pageable, Long movieId) {
        return episodeRepository.findByMovieId(movieId, pageable)
                .map(episodeMapper::toDto);
    }

    @Override
    public EpisodeDto getEpisodeById(Long id) {
        Episode episode = episodeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Episode", "id", id));
        return episodeMapper.toDto(episode);
    }

    @Override
    public List<EpisodeDto> getEpisodesByMovieIdAndSeasonNumber(Long movieId, Integer seasonNumber) {
        return episodeRepository.findByMovieIdAndSeasonNumber(movieId, seasonNumber).stream()
                .map(episodeMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public EpisodeDto createEpisode(EpisodeDto episodeDto) {
        Movie movie = movieRepository.findById(episodeDto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", episodeDto.getMovieId()));
        
        Episode episode = episodeMapper.toEntity(episodeDto);
        episode.setMovie(movie);
        
        Episode savedEpisode = episodeRepository.save(episode);
        return episodeMapper.toDto(savedEpisode);
    }

    @Override
    @Transactional
    public EpisodeDto updateEpisode(Long id, EpisodeDto episodeDto) {
        Episode episode = episodeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Episode", "id", id));
        
        // Manually update fields since updateEntityFromDto method doesn't exist
        episode.setTitle(episodeDto.getTitle());
        episode.setDescription(episodeDto.getDescription());
        episode.setDuration(episodeDto.getDuration());
        episode.setVideoUrl(episodeDto.getVideoUrl());
        episode.setSeasonNumber(episodeDto.getSeasonNumber());
        episode.setEpisodeNumber(episodeDto.getEpisodeNumber());
        
        if (!episode.getMovie().getId().equals(episodeDto.getMovieId())) {
            Movie movie = movieRepository.findById(episodeDto.getMovieId())
                    .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", episodeDto.getMovieId()));
            episode.setMovie(movie);
        }
        
        Episode updatedEpisode = episodeRepository.save(episode);
        return episodeMapper.toDto(updatedEpisode);
    }

    @Override
    @Transactional
    public void deleteEpisode(Long id) {
        if (!episodeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Episode", "id", id);
        }
        episodeRepository.deleteById(id);
    }
}
