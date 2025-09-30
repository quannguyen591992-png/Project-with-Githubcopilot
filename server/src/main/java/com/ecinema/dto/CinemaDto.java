package com.ecinema.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CinemaDto {
    private Long id;
    private String name;
    private String address;
    private String city;
    private String phone;
    private String email;
    private String description;
    private String imagePath;
    private Boolean status;
}
