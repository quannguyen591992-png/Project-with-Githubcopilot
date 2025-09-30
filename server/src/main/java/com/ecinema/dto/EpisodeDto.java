package com.ecinema.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EpisodeDto {

    private Long id;

    @NotNull(message = "Movie ID is required")
    private Long movieId;

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotNull(message = "Episode number is required")
    @Positive(message = "Episode number must be positive")
    private Integer episodeNumber;

    @Positive(message = "Season number must be positive")
    private Integer seasonNumber;

    private String videoUrl;

    private Integer duration;

    private LocalDate releaseDate;
}
