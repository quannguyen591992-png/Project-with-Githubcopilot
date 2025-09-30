package com.ecinema.controller;

import com.ecinema.dto.ShowtimeDto;
import com.ecinema.service.ShowtimeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/showtimes")
@RequiredArgsConstructor
public class ShowtimeController {

    private final ShowtimeService showtimeService;

    @GetMapping
    public ResponseEntity<List<ShowtimeDto>> getAllShowtimes() {
        return ResponseEntity.ok(showtimeService.getAllShowtimes());
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<ShowtimeDto>> getUpcomingShowtimes() {
        return ResponseEntity.ok(showtimeService.getUpcomingShowtimes());
    }

    @GetMapping("/movie/{movieId}")
    public ResponseEntity<List<ShowtimeDto>> getShowtimesForMovie(@PathVariable Long movieId) {
        return ResponseEntity.ok(showtimeService.getShowtimesForMovie(movieId));
    }

    @GetMapping("/cinema/{cinemaId}")
    public ResponseEntity<List<ShowtimeDto>> getShowtimesForCinema(@PathVariable Long cinemaId) {
        return ResponseEntity.ok(showtimeService.getShowtimesForCinema(cinemaId));
    }

    @GetMapping("/screen/{screenId}")
    public ResponseEntity<List<ShowtimeDto>> getShowtimesForScreen(@PathVariable Long screenId) {
        return ResponseEntity.ok(showtimeService.getShowtimesForScreen(screenId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ShowtimeDto> getShowtimeById(@PathVariable Long id) {
        return ResponseEntity.ok(showtimeService.getShowtimeById(id));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ShowtimeDto> createShowtime(@Valid @RequestBody ShowtimeDto showtimeDto) {
        return new ResponseEntity<>(showtimeService.createShowtime(showtimeDto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ShowtimeDto> updateShowtime(@PathVariable Long id, @Valid @RequestBody ShowtimeDto showtimeDto) {
        return ResponseEntity.ok(showtimeService.updateShowtime(id, showtimeDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteShowtime(@PathVariable Long id) {
        showtimeService.deleteShowtime(id);
        return ResponseEntity.noContent().build();
    }
}
