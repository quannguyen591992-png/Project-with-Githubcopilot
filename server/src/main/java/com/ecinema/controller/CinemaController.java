package com.ecinema.controller;

import com.ecinema.dto.CinemaDto;
import com.ecinema.service.CinemaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cinemas")
@RequiredArgsConstructor
public class CinemaController {

    private final CinemaService cinemaService;

    @GetMapping
    public ResponseEntity<List<CinemaDto>> getAllCinemas() {
        return ResponseEntity.ok(cinemaService.getAllCinemas());
    }

    @GetMapping("/active")
    public ResponseEntity<List<CinemaDto>> getActiveCinemas() {
        return ResponseEntity.ok(cinemaService.getActiveCinemas());
    }

    @GetMapping("/by-city")
    public ResponseEntity<List<CinemaDto>> getCinemasByCity(@RequestParam String city) {
        return ResponseEntity.ok(cinemaService.getCinemasByCity(city));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CinemaDto> getCinemaById(@PathVariable Long id) {
        return ResponseEntity.ok(cinemaService.getCinemaById(id));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<CinemaDto> createCinema(@Valid @RequestBody CinemaDto cinemaDto) {
        return new ResponseEntity<>(cinemaService.createCinema(cinemaDto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<CinemaDto> updateCinema(@PathVariable Long id, @Valid @RequestBody CinemaDto cinemaDto) {
        return ResponseEntity.ok(cinemaService.updateCinema(id, cinemaDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteCinema(@PathVariable Long id) {
        cinemaService.deleteCinema(id);
        return ResponseEntity.noContent().build();
    }
}
