# Cinema Booking Online

This project is a web application for browsing and booking movie tickets online.

## Project Structure

```
cinema-booking-online/
├── server/              # Spring Boot backend
├── client/              # React frontend (optional)
├── build.gradle         # Root Gradle build file
├── settings.gradle      # Gradle settings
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
- Gradle build system

## Getting Started

### Prerequisites
- Java 17 JDK
- MySQL 8.0
- Gradle 8.3+ (optional, the wrapper script is included)
- Node.js (for frontend development)

### Database Setup
1. Install MySQL 8.0
2. Create a database and user by running the SQL script:
   ```bash
   mysql -u root -p < database_setup.sql
   ```

### Running the Application

#### Backend
1. Navigate to the project root directory:
   ```bash
   cd cinema-booking-online
   ```
2. Build the project using Gradle:
   ```bash
   ./gradlew build
   ```
3. Run the Spring Boot application:
   ```bash
   ./gradlew :server:bootRun
   ```
   The backend will be available at http://localhost:8080

#### Frontend (Optional)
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

## API Documentation
API documentation is available at http://localhost:8080/swagger-ui/index.html when the application is running.

## Configuration
You can customize the application behavior through the `application.properties` file in the `server/src/main/resources` directory.
