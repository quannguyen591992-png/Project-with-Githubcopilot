# Project Migration: Docker to Gradle

This document outlines the steps taken to migrate the Cinema Booking Online project from Docker to Gradle build system and the changes made to remove the hero banner functionality.

## Changes Made

### 1. Build System Migration

- Created root `build.gradle` file with common configuration
- Created `settings.gradle` file to define project structure
- Created server module `build.gradle` with all dependencies from the original `pom.xml`
- Created `.gitignore` file for Gradle projects
- Updated `README.md` with new Gradle-based instructions

### 2. MySQL Configuration

- Created `application.properties` file with MySQL configuration
- Created `database_setup.sql` script for MySQL database initialization
- Configured Flyway for database migrations

### 3. Removed Hero Banner Functionality

The following files were moved to the `to_remove` directory as they were related to the hero banner functionality:

- Controller: `HeroController.java`
- Service: `HeroService.java`, `HeroServiceImpl.java`
- Repository: `HeroRepository.java`
- Entity: `HeroSettings.java`
- DTO: `HeroDto.java`
- Database migration: `V3__add_hero_settings.sql`

### 4. Security Configuration Updates

- Updated `SecurityConfig.java` to remove hero-related endpoints
- Updated `PublicEndpointFilter.java` to remove hero-related endpoints from public access list

## How to Run the Project

1. Initialize the MySQL database:
   ```bash
   mysql -u root -p < database_setup.sql
   ```

2. Build the project:
   ```bash
   ./gradlew build
   ```

3. Run the server:
   ```bash
   ./gradlew :server:bootRun
   ```

The application will be accessible at http://localhost:8080.

## Note

The frontend (client) code was not modified as part of this migration. It can still be run separately with npm commands as described in the README.
