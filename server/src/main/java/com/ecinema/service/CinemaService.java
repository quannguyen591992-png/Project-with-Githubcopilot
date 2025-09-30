package com.ecinema.service;

import com.ecinema.dto.CinemaDto;
import com.ecinema.entity.Cinema;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.CinemaMapper;
import com.ecinema.repository.CinemaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CinemaService {

    private final CinemaRepository cinemaRepository;
    private final CinemaMapper cinemaMapper;

    public List<CinemaDto> getAllCinemas() {
        return cinemaRepository.findAll().stream()
                .map(cinemaMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<CinemaDto> getActiveCinemas() {
        return cinemaRepository.findByStatusTrue().stream()
                .map(cinemaMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<CinemaDto> getCinemasByCity(String city) {
        return cinemaRepository.findByCityContainingIgnoreCaseAndStatusTrue(city).stream()
                .map(cinemaMapper::toDto)
                .collect(Collectors.toList());
    }

    public CinemaDto getCinemaById(Long id) {
        return cinemaRepository.findById(id)
                .map(cinemaMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Cinema", "id", id));
    }

    @Transactional
    public CinemaDto createCinema(CinemaDto cinemaDto) {
        if (cinemaRepository.existsByName(cinemaDto.getName())) {
            throw new IllegalArgumentException("Cinema with name " + cinemaDto.getName() + " already exists");
        }
        
        Cinema cinema = cinemaMapper.toEntity(cinemaDto);
        Cinema savedCinema = cinemaRepository.save(cinema);
        return cinemaMapper.toDto(savedCinema);
    }

    @Transactional
    public CinemaDto updateCinema(Long id, CinemaDto cinemaDto) {
        Cinema existingCinema = cinemaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cinema", "id", id));
        
        if (!existingCinema.getName().equals(cinemaDto.getName()) && 
                cinemaRepository.existsByName(cinemaDto.getName())) {
            throw new IllegalArgumentException("Cinema with name " + cinemaDto.getName() + " already exists");
        }
        
        cinemaMapper.updateEntityFromDto(cinemaDto, existingCinema);
        Cinema updatedCinema = cinemaRepository.save(existingCinema);
        return cinemaMapper.toDto(updatedCinema);
    }

    @Transactional
    public void deleteCinema(Long id) {
        if (!cinemaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Cinema", "id", id);
        }
        cinemaRepository.deleteById(id);
    }
}
