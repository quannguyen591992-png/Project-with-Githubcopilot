package com.ecinema.repository;

import com.ecinema.entity.Banner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BannerRepository extends JpaRepository<Banner, Long> {
    List<Banner> findByActiveTrue();
    
    List<Banner> findByActiveTrueAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
        LocalDate currentDate, LocalDate currentDate2);
        
    List<Banner> findByActiveTrueOrderByDisplayOrderAsc();
}
