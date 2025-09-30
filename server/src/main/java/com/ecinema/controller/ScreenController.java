package com.ecinema.controller;

import com.ecinema.dto.ScreenDto;
import com.ecinema.service.ScreenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/screens")
@RequiredArgsConstructor
public class ScreenController {

    private final ScreenService screenService;

    @GetMapping
    public ResponseEntity<List<ScreenDto>> getAllScreens() {
        return ResponseEntity.ok(screenService.getAllScreens());
    }

    @GetMapping("/cinema/{cinemaId}")
    public ResponseEntity<List<ScreenDto>> getScreensByCinema(@PathVariable Long cinemaId) {
        return ResponseEntity.ok(screenService.getScreensByCinema(cinemaId));
    }

    @GetMapping("/cinema/{cinemaId}/active")
    public ResponseEntity<List<ScreenDto>> getActiveScreensByCinema(@PathVariable Long cinemaId) {
        return ResponseEntity.ok(screenService.getActiveScreensByCinema(cinemaId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ScreenDto> getScreenById(@PathVariable Long id) {
        return ResponseEntity.ok(screenService.getScreenById(id));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ScreenDto> createScreen(@Valid @RequestBody ScreenDto screenDto) {
        return new ResponseEntity<>(screenService.createScreen(screenDto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ScreenDto> updateScreen(@PathVariable Long id, @Valid @RequestBody ScreenDto screenDto) {
        return ResponseEntity.ok(screenService.updateScreen(id, screenDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteScreen(@PathVariable Long id) {
        screenService.deleteScreen(id);
        return ResponseEntity.noContent().build();
    }
}
