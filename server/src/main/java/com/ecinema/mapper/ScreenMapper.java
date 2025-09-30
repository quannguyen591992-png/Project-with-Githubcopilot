package com.ecinema.mapper;

import com.ecinema.dto.ScreenDto;
import com.ecinema.entity.Screen;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface ScreenMapper {

    @Mapping(target = "cinemaId", source = "cinema.id")
    @Mapping(target = "cinemaName", source = "cinema.name")
    ScreenDto toDto(Screen screen);

    @Mapping(target = "cinema", ignore = true)
    @Mapping(target = "showtimes", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Screen toEntity(ScreenDto screenDto);

    @Mapping(target = "cinema", ignore = true)
    @Mapping(target = "showtimes", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(ScreenDto dto, @MappingTarget Screen entity);
}
