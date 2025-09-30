package com.ecinema.service;

import com.ecinema.dto.ScreenDto;
import com.ecinema.entity.Cinema;
import com.ecinema.entity.Screen;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.ScreenMapper;
import com.ecinema.repository.CinemaRepository;
import com.ecinema.repository.ScreenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScreenService {

    private final ScreenRepository screenRepository;
    private final CinemaRepository cinemaRepository;
    private final ScreenMapper screenMapper;

    public List<ScreenDto> getAllScreens() {
        return screenRepository.findAll().stream()
                .map(screenMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ScreenDto> getScreensByCinema(Long cinemaId) {
        return screenRepository.findByCinemaId(cinemaId).stream()
                .map(screenMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ScreenDto> getActiveScreensByCinema(Long cinemaId) {
        return screenRepository.findByCinemaIdAndStatusTrue(cinemaId).stream()
                .map(screenMapper::toDto)
                .collect(Collectors.toList());
    }

    public ScreenDto getScreenById(Long id) {
        return screenRepository.findById(id)
                .map(screenMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Screen", "id", id));
    }

    @Transactional
    public ScreenDto createScreen(ScreenDto screenDto) {
        Cinema cinema = cinemaRepository.findById(screenDto.getCinemaId())
                .orElseThrow(() -> new ResourceNotFoundException("Cinema", "id", screenDto.getCinemaId()));
        
        if (screenRepository.existsByCinemaIdAndName(screenDto.getCinemaId(), screenDto.getName())) {
            throw new IllegalArgumentException("Screen with name " + screenDto.getName() + " already exists in this cinema");
        }
        
        Screen screen = screenMapper.toEntity(screenDto);
        screen.setCinema(cinema);
        Screen savedScreen = screenRepository.save(screen);
        return screenMapper.toDto(savedScreen);
    }

    @Transactional
    public ScreenDto updateScreen(Long id, ScreenDto screenDto) {
        Screen existingScreen = screenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Screen", "id", id));
        
        Cinema cinema = cinemaRepository.findById(screenDto.getCinemaId())
                .orElseThrow(() -> new ResourceNotFoundException("Cinema", "id", screenDto.getCinemaId()));
        
        if (!existingScreen.getName().equals(screenDto.getName()) &&
                screenRepository.existsByCinemaIdAndName(screenDto.getCinemaId(), screenDto.getName())) {
            throw new IllegalArgumentException("Screen with name " + screenDto.getName() + " already exists in this cinema");
        }
        
        screenMapper.updateEntityFromDto(screenDto, existingScreen);
        existingScreen.setCinema(cinema);
        Screen updatedScreen = screenRepository.save(existingScreen);
        return screenMapper.toDto(updatedScreen);
    }

    @Transactional
    public void deleteScreen(Long id) {
        if (!screenRepository.existsById(id)) {
            throw new ResourceNotFoundException("Screen", "id", id);
        }
        screenRepository.deleteById(id);
    }
}
