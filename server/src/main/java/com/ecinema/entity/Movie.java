package com.ecinema.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "movies")
public class Movie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(name = "original_title")
    private String originalTitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "poster_path")
    private String posterPath;

    @Column(name = "thumbnail_path")
    private String thumbnailPath;

    @Column(name = "trailer_url")
    private String trailerUrl;

    private String director;

    private String actors;

    @Column(name = "release_date")
    private LocalDate releaseDate;

    private Integer duration;

    private String country;

    private String language;

    @Column(name = "age_rating")
    private String ageRating;

    @Column(name = "is_series")
    private Boolean isSeries;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @ManyToMany
    @JoinTable(
        name = "movie_genres",
        joinColumns = @JoinColumn(name = "movie_id"),
        inverseJoinColumns = @JoinColumn(name = "genre_id")
    )
    private Set<Genre> genres = new HashSet<>();

    @OneToMany(mappedBy = "movie", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Episode> episodes = new HashSet<>();

    @OneToMany(mappedBy = "movie", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Review> reviews = new HashSet<>();

    @ManyToMany(mappedBy = "favorites")
    private Set<User> favoritedBy = new HashSet<>();

    @ManyToMany(mappedBy = "watchlist")
    private Set<User> watchlistedBy = new HashSet<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Movie() {}

    public Movie(Long id, String title, String originalTitle, String description, String posterPath, String thumbnailPath, String trailerUrl, String director, String actors, LocalDate releaseDate, Integer duration, String country, String language, String ageRating, Boolean isSeries, Status status, LocalDateTime createdAt, LocalDateTime updatedAt, Set<Genre> genres, Set<Episode> episodes, Set<Review> reviews, Set<User> favoritedBy, Set<User> watchlistedBy) {
        this.id = id;
        this.title = title;
        this.originalTitle = originalTitle;
        this.description = description;
        this.posterPath = posterPath;
        this.thumbnailPath = thumbnailPath;
        this.trailerUrl = trailerUrl;
        this.director = director;
        this.actors = actors;
        this.releaseDate = releaseDate;
        this.duration = duration;
        this.country = country;
        this.language = language;
        this.ageRating = ageRating;
        this.isSeries = isSeries;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.genres = genres != null ? genres : new HashSet<>();
        this.episodes = episodes != null ? episodes : new HashSet<>();
        this.reviews = reviews != null ? reviews : new HashSet<>();
        this.favoritedBy = favoritedBy != null ? favoritedBy : new HashSet<>();
        this.watchlistedBy = watchlistedBy != null ? watchlistedBy : new HashSet<>();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getOriginalTitle() { return originalTitle; }
    public void setOriginalTitle(String originalTitle) { this.originalTitle = originalTitle; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getPosterPath() { return posterPath; }
    public void setPosterPath(String posterPath) { this.posterPath = posterPath; }

    public String getThumbnailPath() { return thumbnailPath; }
    public void setThumbnailPath(String thumbnailPath) { this.thumbnailPath = thumbnailPath; }

    public String getTrailerUrl() { return trailerUrl; }
    public void setTrailerUrl(String trailerUrl) { this.trailerUrl = trailerUrl; }

    public String getDirector() { return director; }
    public void setDirector(String director) { this.director = director; }

    public String getActors() { return actors; }
    public void setActors(String actors) { this.actors = actors; }

    public LocalDate getReleaseDate() { return releaseDate; }
    public void setReleaseDate(LocalDate releaseDate) { this.releaseDate = releaseDate; }

    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getAgeRating() { return ageRating; }
    public void setAgeRating(String ageRating) { this.ageRating = ageRating; }

    public Boolean getIsSeries() { return isSeries; }
    public void setIsSeries(Boolean isSeries) { this.isSeries = isSeries; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public Set<Genre> getGenres() { return genres; }
    public void setGenres(Set<Genre> genres) { this.genres = genres; }

    public Set<Episode> getEpisodes() { return episodes; }
    public void setEpisodes(Set<Episode> episodes) { this.episodes = episodes; }

    public Set<Review> getReviews() { return reviews; }
    public void setReviews(Set<Review> reviews) { this.reviews = reviews; }

    public Set<User> getFavoritedBy() { return favoritedBy; }
    public void setFavoritedBy(Set<User> favoritedBy) { this.favoritedBy = favoritedBy; }

    public Set<User> getWatchlistedBy() { return watchlistedBy; }
    public void setWatchlistedBy(Set<User> watchlistedBy) { this.watchlistedBy = watchlistedBy; }

    public enum Status {
        COMING_SOON, NOW_SHOWING, ENDED
    }
}
