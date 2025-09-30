# Cinema Booking Online

This project is a web application for browsing and booking movie tickets online.

## Repository Information
- **GitHub Repository**: https://github.com/NguyenHaiQuan592/copilot-project-QuanNguyen.git
- **Author**: NguyenHaiQuan592
- **Project Type**: Full-stack Web Application
- **Last Updated**: September 30, 2025

## Project Structure

```
cinema-booking-online/
├── client/              # React frontend
├── server/              # Spring Boot backend
└── README.md            # Project documentation
```

## Technologies

### Frontend
- React with Vite
- React Router for navigation
- Zustand for state management
- Axios for API requests
- TailwindCSS for styling

### Backend
- Java 17 with Spring Boot 3.x
- Spring Security with JWT authentication
- Spring Data JPA with Hibernate
- MySQL database
- Flyway for database migrations
- MapStruct for object mapping
- Lombok for reducing boilerplate code

## Getting Started

### Prerequisites
- Java 17 (for backend development)
- Node.js (for frontend development)
- MySQL 8.0

### Local Development

#### Backend
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will be available at http://localhost:8080

#### Frontend
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT tokens
- `POST /api/auth/refresh-token` - Refresh JWT token
- `POST /api/auth/logout` - Logout and invalidate token

### Movies
- `GET /api/movies` - Get all movies (paginated)
- `GET /api/movies/{id}` - Get movie by ID
- `POST /api/movies` - Create a new movie (Admin)
- `PUT /api/movies/{id}` - Update movie (Admin)
- `DELETE /api/movies/{id}` - Delete movie (Admin)
- `POST /api/movies/{id}/poster` - Upload movie poster (Admin)
- `GET /api/movies/now-showing` - Get now showing movies
- `GET /api/movies/coming-soon` - Get coming soon movies
- `GET /api/movies/series` - Get series movies

### Genres
- `GET /api/genres` - Get all genres
- `GET /api/genres/{id}` - Get genre by ID
- `POST /api/genres` - Create a new genre (Admin)
- `PUT /api/genres/{id}` - Update genre (Admin)
- `DELETE /api/genres/{id}` - Delete genre (Admin)

### Episodes
- `GET /api/episodes` - Get all episodes (paginated)
- `GET /api/episodes/{id}` - Get episode by ID
- `GET /api/episodes/movie/{movieId}/season/{seasonNumber}` - Get episodes for a movie season
- `POST /api/episodes` - Create a new episode (Admin)
- `PUT /api/episodes/{id}` - Update episode (Admin)
- `DELETE /api/episodes/{id}` - Delete episode (Admin)

### User Features
- `GET /api/users/favorites` - Get user favorites
- `POST /api/users/favorites/{movieId}` - Add movie to favorites
- `DELETE /api/users/favorites/{movieId}` - Remove movie from favorites
- `GET /api/users/watchlist` - Get user watchlist
- `POST /api/users/watchlist/{movieId}` - Add movie to watchlist
- `DELETE /api/users/watchlist/{movieId}` - Remove movie from watchlist

### Reviews
- `GET /api/reviews` - Get all reviews (paginated)
- `GET /api/reviews/{id}` - Get review by ID
- `POST /api/reviews` - Create a new review
- `PUT /api/reviews/{id}` - Update review
- `DELETE /api/reviews/{id}` - Delete review
- `GET /api/reviews/movie/{movieId}/average-rating` - Get average rating for a movie
- `GET /api/reviews/user/movie/{movieId}` - Get user's review for a movie

## Database Schema

The application uses a relational database with the following main tables:
- users
- movies
- genres
- episodes
- reviews
- user_favorites
- user_watchlist
- cinemas
- screens
- showtimes
- banners

## License

This project is for educational purposes only.
