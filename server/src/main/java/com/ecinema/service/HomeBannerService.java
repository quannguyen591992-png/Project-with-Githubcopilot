package com.ecinema.service;

import com.ecinema.dto.HomeBannerDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface HomeBannerService {
    
    List<HomeBannerDto> getAllBanners();
    
    List<HomeBannerDto> getActiveBanners();
    
    HomeBannerDto getBannerById(Long id);
    
    HomeBannerDto createBanner(HomeBannerDto bannerDto);
    
    HomeBannerDto updateBanner(Long id, HomeBannerDto bannerDto);
    
    void deleteBanner(Long id);
    
    // Phương thức để upload ảnh banner
    HomeBannerDto uploadBannerImage(Long bannerId, MultipartFile file);
    
    // Phương thức để tạo banner mới với file ảnh
    HomeBannerDto createBannerWithImage(HomeBannerDto bannerDto, MultipartFile file);
    
    // Phương thức để cập nhật thứ tự hiển thị
    void updateBannerOrder(List<Long> bannerIds);
}
