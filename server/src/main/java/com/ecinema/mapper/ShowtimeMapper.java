package com.ecinema.mapper;

import com.ecinema.dto.ShowtimeDto;
import com.ecinema.entity.Showtime;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface ShowtimeMapper {

    @Mapping(target = "movieId", source = "movie.id")
    @Mapping(target = "movieTitle", source = "movie.title")
    @Mapping(target = "screenId", source = "screen.id")
    @Mapping(target = "screenName", source = "screen.name")
    @Mapping(target = "cinemaId", source = "screen.cinema.id")
    @Mapping(target = "cinemaName", source = "screen.cinema.name")
    ShowtimeDto toDto(Showtime showtime);

    @Mapping(target = "movie", ignore = true)
    @Mapping(target = "screen", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Showtime toEntity(ShowtimeDto showtimeDto);

    @Mapping(target = "movie", ignore = true)
    @Mapping(target = "screen", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(ShowtimeDto dto, @MappingTarget Showtime entity);
}
