package com.ecinema.mapper;

import com.ecinema.dto.GenreDto;
import com.ecinema.entity.Genre;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(componentModel = "spring")
public interface GenreMapper {

    GenreMapper INSTANCE = Mappers.getMapper(GenreMapper.class);

    @Mapping(target = "movies", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Genre toEntity(GenreDto dto);

    GenreDto toDto(Genre entity);

    List<GenreDto> toDtoList(List<Genre> entities);
}
