package com.ecinema.service;

import com.ecinema.dto.BannerDto;
import com.ecinema.entity.Banner;
import com.ecinema.entity.Movie;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.BannerMapper;
import com.ecinema.repository.BannerRepository;
import com.ecinema.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BannerService {

    private final BannerRepository bannerRepository;
    private final MovieRepository movieRepository;
    private final BannerMapper bannerMapper;

    public List<BannerDto> getAllBanners() {
        return bannerRepository.findAll().stream()
                .map(bannerMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<BannerDto> getActiveBanners() {
        LocalDate today = LocalDate.now();
        return bannerRepository.findByActiveTrueAndStartDateLessThanEqualAndEndDateGreaterThanEqual(today, today).stream()
                .map(bannerMapper::toDto)
                .collect(Collectors.toList());
    }

    public BannerDto getBannerById(Long id) {
        return bannerRepository.findById(id)
                .map(bannerMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id));
    }

    @Transactional
    public BannerDto createBanner(BannerDto bannerDto) {
        Banner banner = bannerMapper.toEntity(bannerDto);
        
        if (bannerDto.getMovieId() != null) {
            Movie movie = movieRepository.findById(bannerDto.getMovieId())
                    .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", bannerDto.getMovieId()));
            banner.setMovie(movie);
        }
        
        Banner savedBanner = bannerRepository.save(banner);
        return bannerMapper.toDto(savedBanner);
    }

    @Transactional
    public BannerDto updateBanner(Long id, BannerDto bannerDto) {
        Banner existingBanner = bannerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id));
        
        bannerMapper.updateEntityFromDto(bannerDto, existingBanner);
        
        if (bannerDto.getMovieId() != null) {
            Movie movie = movieRepository.findById(bannerDto.getMovieId())
                    .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", bannerDto.getMovieId()));
            existingBanner.setMovie(movie);
        } else {
            existingBanner.setMovie(null);
        }
        
        Banner updatedBanner = bannerRepository.save(existingBanner);
        return bannerMapper.toDto(updatedBanner);
    }

    @Transactional
    public void deleteBanner(Long id) {
        if (!bannerRepository.existsById(id)) {
            throw new ResourceNotFoundException("Banner", "id", id);
        }
        bannerRepository.deleteById(id);
    }
}
