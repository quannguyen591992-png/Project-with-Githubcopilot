package com.ecinema.repository;

import com.ecinema.entity.Screen;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScreenRepository extends JpaRepository<Screen, Long> {
    List<Screen> findByCinemaId(Long cinemaId);
    
    List<Screen> findByCinemaIdAndStatusTrue(Long cinemaId);
    
    boolean existsByCinemaIdAndName(Long cinemaId, String name);
}
