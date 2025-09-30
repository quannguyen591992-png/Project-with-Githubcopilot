package com.ecinema.controller;

import com.ecinema.dto.HomeBannerDto;
import com.ecinema.service.HomeBannerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/banners")
@RequiredArgsConstructor
@Slf4j
public class HomeBannerController {

    private final HomeBannerService bannerService;

    @GetMapping
    public ResponseEntity<List<HomeBannerDto>> getAllBanners() {
        return ResponseEntity.ok(bannerService.getAllBanners());
    }

    @GetMapping("/active")
    public ResponseEntity<List<HomeBannerDto>> getActiveBanners() {
        return ResponseEntity.ok(bannerService.getActiveBanners());
    }

    @GetMapping("/{id}")
    public ResponseEntity<HomeBannerDto> getBannerById(@PathVariable Long id) {
        return ResponseEntity.ok(bannerService.getBannerById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HomeBannerDto> createBanner(@Valid @RequestBody HomeBannerDto bannerDto) {
        return new ResponseEntity<>(bannerService.createBanner(bannerDto), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HomeBannerDto> updateBanner(
            @PathVariable Long id, 
            @Valid @RequestBody HomeBannerDto bannerDto) {
        return ResponseEntity.ok(bannerService.updateBanner(id, bannerDto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBanner(@PathVariable Long id) {
        bannerService.deleteBanner(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping(value = "/{id}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HomeBannerDto> uploadBannerImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(bannerService.uploadBannerImage(id, file));
    }

    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HomeBannerDto> createBannerWithImage(
            @RequestPart("banner") @Valid HomeBannerDto bannerDto,
            @RequestPart("file") MultipartFile file) {
        return new ResponseEntity<>(bannerService.createBannerWithImage(bannerDto, file), HttpStatus.CREATED);
    }

    @PutMapping("/order")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> updateBannerOrder(@RequestBody List<Long> bannerIds) {
        bannerService.updateBannerOrder(bannerIds);
        return ResponseEntity.ok().build();
    }
}
