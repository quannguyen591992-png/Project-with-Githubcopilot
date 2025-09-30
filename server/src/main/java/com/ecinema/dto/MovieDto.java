package com.ecinema.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MovieDto {

    private Long id;

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    private String title;

    @Size(max = 255, message = "Original title cannot exceed 255 characters")
    private String originalTitle;

    private String description;

    private String posterPath;

    private String thumbnailPath;

    private String trailerUrl;

    private String director;

    private String actors;

    private LocalDate releaseDate;

    private Integer duration;

    private String country;

    private String language;

    private String ageRating;

    @NotNull(message = "Is series flag is required")
    private Boolean isSeries;

    @NotNull(message = "Status is required")
    private String status;

    private List<Long> genreIds;
}
