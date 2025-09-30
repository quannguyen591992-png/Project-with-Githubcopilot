package com.ecinema.service.impl;

import com.ecinema.dto.HomeBannerDto;
import com.ecinema.entity.HomeBanner;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.HomeBannerMapper;
import com.ecinema.repository.HomeBannerRepository;
import com.ecinema.service.HomeBannerService;
import com.ecinema.service.StorageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Service
@RequiredArgsConstructor
@Slf4j
public class HomeBannerServiceImpl implements HomeBannerService {

    private final HomeBannerRepository bannerRepository;
    private final HomeBannerMapper bannerMapper;
    private final StorageService storageService;

    @Override
    public List<HomeBannerDto> getAllBanners() {
        return bannerRepository.findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(bannerMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<HomeBannerDto> getActiveBanners() {
        return bannerRepository.findByActiveOrderByDisplayOrderAsc(true)
                .stream()
                .map(bannerMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public HomeBannerDto getBannerById(Long id) {
        return bannerRepository.findById(id)
                .map(bannerMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id.toString()));
    }

    @Override
    @Transactional
    public HomeBannerDto createBanner(HomeBannerDto bannerDto) {
        HomeBanner banner = bannerMapper.toEntity(bannerDto);
        banner = bannerRepository.save(banner);
        return bannerMapper.toDto(banner);
    }

    @Override
    @Transactional
    public HomeBannerDto updateBanner(Long id, HomeBannerDto bannerDto) {
        HomeBanner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id.toString()));
        
        bannerMapper.updateEntityFromDto(bannerDto, banner);
        banner = bannerRepository.save(banner);
        return bannerMapper.toDto(banner);
    }

    @Override
    @Transactional
    public void deleteBanner(Long id) {
        HomeBanner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id.toString()));
        
        // Nếu có file ảnh, xóa file
        if (banner.getImageUrl() != null && !banner.getImageUrl().isEmpty()) {
            try {
                storageService.deleteFile(banner.getImageUrl());
            } catch (Exception e) {
                log.error("Error deleting banner image: {}", e.getMessage());
            }
        }
        
        bannerRepository.delete(banner);
    }

    @Override
    @Transactional
    public HomeBannerDto uploadBannerImage(Long bannerId, MultipartFile file) {
        HomeBanner banner = bannerRepository.findById(bannerId)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", bannerId.toString()));
        
        try {
            // Nếu đã có ảnh cũ, xóa ảnh cũ
            if (banner.getImageUrl() != null && !banner.getImageUrl().isEmpty()) {
                storageService.deleteFile(banner.getImageUrl());
            }
            
            // Upload ảnh mới
            String imageUrl = storageService.storeFile(file, "banners");
            banner.setImageUrl(imageUrl);
            banner = bannerRepository.save(banner);
            
            return bannerMapper.toDto(banner);
        } catch (IOException e) {
            throw new RuntimeException("Could not upload the banner image: " + e.getMessage());
        }
    }

    @Override
    @Transactional
    public HomeBannerDto createBannerWithImage(HomeBannerDto bannerDto, MultipartFile file) {
        try {
            // Upload ảnh
            String imageUrl = storageService.storeFile(file, "banners");
            bannerDto.setImageUrl(imageUrl);
            
            // Tạo banner
            return createBanner(bannerDto);
        } catch (IOException e) {
            throw new RuntimeException("Could not upload the banner image: " + e.getMessage());
        }
    }

    @Override
    @Transactional
    public void updateBannerOrder(List<Long> bannerIds) {
        List<HomeBanner> banners = bannerRepository.findAllById(bannerIds);
        
        // Tạo map từ id đến vị trí mới
        IntStream.range(0, bannerIds.size()).forEach(index -> {
            Long id = bannerIds.get(index);
            banners.stream()
                    .filter(banner -> banner.getId().equals(id))
                    .findFirst()
                    .ifPresent(banner -> banner.setDisplayOrder(index));
        });
        
        bannerRepository.saveAll(banners);
    }
}
