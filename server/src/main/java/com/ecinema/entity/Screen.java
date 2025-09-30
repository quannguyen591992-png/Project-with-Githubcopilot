package com.ecinema.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "screens", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"cinema_id", "name"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Screen {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cinema_id", nullable = false)
    private Cinema cinema;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private Integer capacity;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private ScreenType screenType;
    
    private Boolean status;
    
    @OneToMany(mappedBy = "screen", cascade = CascadeType.ALL)
    @Builder.Default
    private List<Showtime> showtimes = new ArrayList<>();
    
    @CreationTimestamp
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    private LocalDateTime updatedAt;
    
    public enum ScreenType {
        _2D("2D"), _3D("3D"), IMAX("IMAX"), _4DX("4DX");
        
        private final String label;
        
        ScreenType(String label) {
            this.label = label;
        }
        
        public String getLabel() {
            return label;
        }
    }
}
