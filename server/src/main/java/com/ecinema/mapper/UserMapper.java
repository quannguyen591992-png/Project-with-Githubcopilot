package com.ecinema.mapper;

import com.ecinema.dto.UserRegistrationDto;
import com.ecinema.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface UserMapper {

    UserMapper INSTANCE = Mappers.getMapper(UserMapper.class);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "role", constant = "USER")
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "favorites", ignore = true)
    @Mapping(target = "watchlist", ignore = true)
    @Mapping(target = "reviews", ignore = true)
    User toEntity(UserRegistrationDto dto);
}
