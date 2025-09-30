package com.ecinema.repository;

import com.ecinema.entity.HomeBanner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HomeBannerRepository extends JpaRepository<HomeBanner, Long> {
    
    List<HomeBanner> findByActiveOrderByDisplayOrderAsc(Boolean active);
    
    List<HomeBanner> findAllByOrderByDisplayOrderAsc();
}
