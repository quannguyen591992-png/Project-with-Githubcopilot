package com.ecinema.service;

import com.ecinema.dto.ShowtimeDto;
import com.ecinema.entity.Movie;
import com.ecinema.entity.Screen;
import com.ecinema.entity.Showtime;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.ShowtimeMapper;
import com.ecinema.repository.MovieRepository;
import com.ecinema.repository.ScreenRepository;
import com.ecinema.repository.ShowtimeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShowtimeService {

    private final ShowtimeRepository showtimeRepository;
    private final MovieRepository movieRepository;
    private final ScreenRepository screenRepository;
    private final ShowtimeMapper showtimeMapper;

    public List<ShowtimeDto> getAllShowtimes() {
        return showtimeRepository.findAll().stream()
                .map(showtimeMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ShowtimeDto> getUpcomingShowtimes() {
        LocalDateTime now = LocalDateTime.now();
        return showtimeRepository.findByStartTimeGreaterThanEqual(now).stream()
                .map(showtimeMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ShowtimeDto> getShowtimesForMovie(Long movieId) {
        LocalDateTime now = LocalDateTime.now();
        return showtimeRepository.findByMovieIdAndStartTimeGreaterThanEqual(movieId, now).stream()
                .map(showtimeMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ShowtimeDto> getShowtimesForCinema(Long cinemaId) {
        return showtimeRepository.findByScreenCinemaId(cinemaId).stream()
                .map(showtimeMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ShowtimeDto> getShowtimesForScreen(Long screenId) {
        return showtimeRepository.findByScreenId(screenId).stream()
                .map(showtimeMapper::toDto)
                .collect(Collectors.toList());
    }

    public ShowtimeDto getShowtimeById(Long id) {
        return showtimeRepository.findById(id)
                .map(showtimeMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Showtime", "id", id));
    }

    @Transactional
    public ShowtimeDto createShowtime(ShowtimeDto showtimeDto) {
        Movie movie = movieRepository.findById(showtimeDto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", showtimeDto.getMovieId()));
        
        Screen screen = screenRepository.findById(showtimeDto.getScreenId())
                .orElseThrow(() -> new ResourceNotFoundException("Screen", "id", showtimeDto.getScreenId()));
        
        // Check for conflicting showtimes
        List<Showtime> conflictingShowtimes = showtimeRepository.findConflictingShowtimes(
                showtimeDto.getScreenId(),
                showtimeDto.getStartTime(),
                showtimeDto.getEndTime()
        );
        
        if (!conflictingShowtimes.isEmpty()) {
            throw new IllegalArgumentException("There is already a showtime scheduled for this screen during the selected time period");
        }
        
        Showtime showtime = showtimeMapper.toEntity(showtimeDto);
        showtime.setMovie(movie);
        showtime.setScreen(screen);
        showtime.setStatus(Showtime.ShowtimeStatus.valueOf(showtimeDto.getStatus()));
        
        Showtime savedShowtime = showtimeRepository.save(showtime);
        return showtimeMapper.toDto(savedShowtime);
    }

    @Transactional
    public ShowtimeDto updateShowtime(Long id, ShowtimeDto showtimeDto) {
        Showtime existingShowtime = showtimeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Showtime", "id", id));
        
        Movie movie = movieRepository.findById(showtimeDto.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", showtimeDto.getMovieId()));
        
        Screen screen = screenRepository.findById(showtimeDto.getScreenId())
                .orElseThrow(() -> new ResourceNotFoundException("Screen", "id", showtimeDto.getScreenId()));
        
        // Check for conflicting showtimes (excluding this showtime)
        List<Showtime> conflictingShowtimes = showtimeRepository.findConflictingShowtimes(
                showtimeDto.getScreenId(),
                showtimeDto.getStartTime(),
                showtimeDto.getEndTime()
        ).stream()
         .filter(s -> !s.getId().equals(id))
         .collect(Collectors.toList());
        
        if (!conflictingShowtimes.isEmpty()) {
            throw new IllegalArgumentException("There is already another showtime scheduled for this screen during the selected time period");
        }
        
        showtimeMapper.updateEntityFromDto(showtimeDto, existingShowtime);
        existingShowtime.setMovie(movie);
        existingShowtime.setScreen(screen);
        existingShowtime.setStatus(Showtime.ShowtimeStatus.valueOf(showtimeDto.getStatus()));
        
        Showtime updatedShowtime = showtimeRepository.save(existingShowtime);
        return showtimeMapper.toDto(updatedShowtime);
    }

    @Transactional
    public void deleteShowtime(Long id) {
        if (!showtimeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Showtime", "id", id);
        }
        showtimeRepository.deleteById(id);
    }
}
