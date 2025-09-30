package com.ecinema.controller;

import com.ecinema.dto.EpisodeDto;
import com.ecinema.service.EpisodeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/episodes")
@RequiredArgsConstructor
public class EpisodeController {

    private final EpisodeService episodeService;

    @GetMapping
    public ResponseEntity<Page<EpisodeDto>> getAllEpisodes(
            @PageableDefault(size = 10, sort = "id", direction = Sort.Direction.DESC) Pageable pageable,
            @RequestParam(required = false) Long movieId) {
        
        if (movieId != null) {
            return ResponseEntity.ok(episodeService.getEpisodesByMovieId(pageable, movieId));
        }
        
        return ResponseEntity.ok(episodeService.getAllEpisodes(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EpisodeDto> getEpisodeById(@PathVariable Long id) {
        return ResponseEntity.ok(episodeService.getEpisodeById(id));
    }

    @GetMapping("/movie/{movieId}/season/{seasonNumber}")
    public ResponseEntity<List<EpisodeDto>> getEpisodesByMovieIdAndSeasonNumber(
            @PathVariable Long movieId, @PathVariable Integer seasonNumber) {
        
        return ResponseEntity.ok(episodeService.getEpisodesByMovieIdAndSeasonNumber(movieId, seasonNumber));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<EpisodeDto> createEpisode(@Valid @RequestBody EpisodeDto episodeDto) {
        return new ResponseEntity<>(episodeService.createEpisode(episodeDto), HttpStatus.CREATED);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<EpisodeDto> updateEpisode(@PathVariable Long id, @Valid @RequestBody EpisodeDto episodeDto) {
        return ResponseEntity.ok(episodeService.updateEpisode(id, episodeDto));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEpisode(@PathVariable Long id) {
        episodeService.deleteEpisode(id);
        return ResponseEntity.noContent().build();
    }
}
