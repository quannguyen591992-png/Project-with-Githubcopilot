package com.ecinema.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScreenDto {
    private Long id;
    private Long cinemaId;
    private String cinemaName;
    private String name;
    private Integer capacity;
    private String screenType;
    private Boolean status;
}
