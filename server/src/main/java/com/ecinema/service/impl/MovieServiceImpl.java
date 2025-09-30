package com.ecinema.service.impl;

import com.ecinema.dto.MovieDto;
import com.ecinema.entity.Genre;
import com.ecinema.entity.Movie;
import com.ecinema.exception.ResourceNotFoundException;
import com.ecinema.mapper.MovieMapper;
import com.ecinema.repository.GenreRepository;
import com.ecinema.repository.MovieRepository;
import com.ecinema.service.MovieService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class MovieServiceImpl implements MovieService {

    private final MovieRepository movieRepository;
    private final GenreRepository genreRepository;
    private final MovieMapper movieMapper;

    @Value("${file.upload-dir:/app/uploads}")
    private String uploadDir;

    @Override
    public Page<MovieDto> getAllMovies(Pageable pageable, String status, Long genreId, String search) {
        if (search != null && !search.isEmpty()) {
            return movieRepository.searchByKeyword(search, pageable)
                    .map(movieMapper::toDto);
        } else if (genreId != null && status != null) {
            return movieRepository.findByGenreIdAndStatus(
                    genreId,
                    Movie.Status.valueOf(status),
                    pageable
            ).map(movieMapper::toDto);
        } else if (genreId != null) {
            return movieRepository.findByGenreId(genreId, pageable)
                    .map(movieMapper::toDto);
        } else if (status != null) {
            return movieRepository.findByStatus(Movie.Status.valueOf(status), pageable)
                    .map(movieMapper::toDto);
        } else {
            return movieRepository.findAll(pageable)
                    .map(movieMapper::toDto);
        }
    }

    @Override
    public MovieDto getMovieById(Long id) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", id.toString()));
        return movieMapper.toDto(movie);
    }

    @Override
    @Transactional
    public MovieDto createMovie(MovieDto movieDto) {
        Movie movie = movieMapper.toEntity(movieDto);
        
        // Thiết lập thể loại phim
        if (movieDto.getGenreIds() != null && !movieDto.getGenreIds().isEmpty()) {
            Set<Genre> genres = movieDto.getGenreIds().stream()
                    .map(genreId -> genreRepository.findById(genreId)
                            .orElseThrow(() -> new ResourceNotFoundException("Genre", "id", genreId.toString())))
                    .collect(Collectors.toSet());
            movie.setGenres(genres);
        }
        
        Movie savedMovie = movieRepository.save(movie);
        return movieMapper.toDto(savedMovie);
    }

    @Override
    @Transactional
    public MovieDto updateMovie(Long id, MovieDto movieDto) {
        Movie existingMovie = movieRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", id.toString()));
        
        // Cập nhật thông tin cơ bản
        existingMovie.setTitle(movieDto.getTitle());
        existingMovie.setOriginalTitle(movieDto.getOriginalTitle());
        existingMovie.setDescription(movieDto.getDescription());
        existingMovie.setDirector(movieDto.getDirector());
        existingMovie.setActors(movieDto.getActors());
        existingMovie.setReleaseDate(movieDto.getReleaseDate());
        existingMovie.setDuration(movieDto.getDuration());
        existingMovie.setCountry(movieDto.getCountry());
        existingMovie.setLanguage(movieDto.getLanguage());
        existingMovie.setAgeRating(movieDto.getAgeRating());
        existingMovie.setIsSeries(movieDto.getIsSeries());
        existingMovie.setTrailerUrl(movieDto.getTrailerUrl());
        
        if (movieDto.getStatus() != null) {
            existingMovie.setStatus(Movie.Status.valueOf(movieDto.getStatus()));
        }
        
        // Cập nhật thể loại phim
        if (movieDto.getGenreIds() != null) {
            Set<Genre> genres = new HashSet<>();
            for (Long genreId : movieDto.getGenreIds()) {
                Genre genre = genreRepository.findById(genreId)
                        .orElseThrow(() -> new ResourceNotFoundException("Genre", "id", genreId.toString()));
                genres.add(genre);
            }
            existingMovie.setGenres(genres);
        }
        
        Movie updatedMovie = movieRepository.save(existingMovie);
        return movieMapper.toDto(updatedMovie);
    }

    @Override
    @Transactional
    public void deleteMovie(Long id) {
        if (!movieRepository.existsById(id)) {
            throw new ResourceNotFoundException("Movie", "id", id.toString());
        }
        movieRepository.deleteById(id);
    }

    @Override
    @Transactional
    public MovieDto uploadPoster(Long id, MultipartFile file) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "id", id.toString()));
        
        try {
            // Tạo thư mục nếu chưa tồn tại
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            // Tạo tên file duy nhất
            String fileExtension = getFileExtension(file.getOriginalFilename());
            String fileName = UUID.randomUUID().toString() + fileExtension;
            Path targetLocation = uploadPath.resolve(fileName);
            
            // Lưu file
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            
            // Cập nhật đường dẫn trong database
            movie.setPosterPath(fileName);
            movie.setThumbnailPath(fileName); // Có thể xử lý thumbnail riêng nếu cần
            
            Movie updatedMovie = movieRepository.save(movie);
            return movieMapper.toDto(updatedMovie);
        } catch (IOException ex) {
            throw new RuntimeException("Could not store file " + file.getOriginalFilename(), ex);
        }
    }

    @Override
    public Page<MovieDto> getMoviesByStatus(Pageable pageable, String status) {
        return movieRepository.findByStatus(Movie.Status.valueOf(status), pageable)
                .map(movieMapper::toDto);
    }

    @Override
    public Page<MovieDto> getSeriesMovies(Pageable pageable) {
        return movieRepository.findByIsSeries(true, pageable)
                .map(movieMapper::toDto);
    }
    
    private String getFileExtension(String fileName) {
        if (fileName == null) {
            return "";
        }
        int dotIndex = fileName.lastIndexOf('.');
        return (dotIndex == -1) ? "" : fileName.substring(dotIndex);
    }
}
