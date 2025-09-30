package com.ecinema.mapper;

import com.ecinema.dto.HomeBannerDto;
import com.ecinema.entity.HomeBanner;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface HomeBannerMapper {

    HomeBannerDto toDto(HomeBanner banner);
    
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    HomeBanner toEntity(HomeBannerDto dto);
    
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromDto(HomeBannerDto dto, @MappingTarget HomeBanner banner);
}
