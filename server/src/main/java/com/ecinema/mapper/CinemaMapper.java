package com.ecinema.mapper;

import com.ecinema.dto.CinemaDto;
import com.ecinema.entity.Cinema;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface CinemaMapper {

    CinemaDto toDto(Cinema cinema);

    @Mapping(target = "screens", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Cinema toEntity(CinemaDto cinemaDto);

    @Mapping(target = "screens", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(CinemaDto dto, @MappingTarget Cinema entity);
}
