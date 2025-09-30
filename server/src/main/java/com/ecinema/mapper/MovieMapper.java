package com.ecinema.mapper;

import com.ecinema.dto.MovieDto;
import com.ecinema.entity.Genre;
import com.ecinema.entity.Movie;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;
import org.mapstruct.factory.Mappers;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface MovieMapper {

    MovieMapper INSTANCE = Mappers.getMapper(MovieMapper.class);

    @Mapping(target = "genres", ignore = true)
    @Mapping(target = "episodes", ignore = true)
    @Mapping(target = "reviews", ignore = true)
    @Mapping(target = "favoritedBy", ignore = true)
    @Mapping(target = "watchlistedBy", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "status", source = "status", qualifiedByName = "stringToStatus")
    Movie toEntity(MovieDto dto);

    @Mapping(target = "genreIds", source = "genres", qualifiedByName = "genresToIds")
    @Mapping(target = "status", source = "status", qualifiedByName = "statusToString")
    MovieDto toDto(Movie entity);

    List<MovieDto> toDtoList(List<Movie> entities);

    @Named("stringToStatus")
    default Movie.Status stringToStatus(String status) {
        if (status == null) {
            return null;
        }
        return Movie.Status.valueOf(status);
    }

    @Named("statusToString")
    default String statusToString(Movie.Status status) {
        if (status == null) {
            return null;
        }
        return status.name();
    }

    @Named("genresToIds")
    default List<Long> genresToIds(Set<Genre> genres) {
        if (genres == null) {
            return null;
        }
        return genres.stream()
                .map(Genre::getId)
                .collect(Collectors.toList());
    }
}
