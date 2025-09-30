package com.ecinema.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BannerDto {
    private Long id;
    private String title;
    private String imagePath;
    private String linkUrl;
    private Long movieId;
    private String movieTitle;
    private Integer displayOrder;
    private Boolean active;
    private LocalDate startDate;
    private LocalDate endDate;
}
