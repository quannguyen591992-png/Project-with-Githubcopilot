package com.ecinema.mapper;

import com.ecinema.dto.EpisodeDto;
import com.ecinema.entity.Episode;
import com.ecinema.entity.Movie;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(componentModel = "spring")
public interface EpisodeMapper {

    EpisodeMapper INSTANCE = Mappers.getMapper(EpisodeMapper.class);

    @Mapping(target = "movie", source = "movieId", qualifiedByName = "idToMovie")
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Episode toEntity(EpisodeDto dto);

    @Mapping(target = "movieId", source = "movie.id")
    EpisodeDto toDto(Episode entity);

    List<EpisodeDto> toDtoList(List<Episode> entities);

    @Named("idToMovie")
    default Movie idToMovie(Long id) {
        if (id == null) {
            return null;
        }
        Movie movie = new Movie();
        movie.setId(id);
        return movie;
    }
}
