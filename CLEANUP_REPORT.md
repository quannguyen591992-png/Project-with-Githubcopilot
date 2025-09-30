# Cleanup Summary

The following changes were made to streamline the project:

## Removed Items
1. All `.bak` files related to Gradle
2. Docker-related files:
   - docker-compose.yml
   - server/Dockerfile
   - client/Dockerfile
3. Backup Gradle directory
4. To_remove directory containing unused components
5. Test shell scripts (test-jwt.sh, test-session.sh)
6. Test HTML files in the root directory

## Fixed Issues
1. Fixed the `<name>` tag in the server/pom.xml file
2. Updated the README.md to reflect changes:
   - Removed Docker configuration
   - Updated prerequisites to focus on direct development
   - Added Cinemas, Screens, Showtimes, and Banners to the database schema

## Added Items
1. Created a start-app.bat script to easily start both backend and frontend

## Current Project Setup
- Backend: Spring Boot with Maven
- Frontend: React with Vite
- Database: MySQL
- No Docker or Gradle components

To run the application:
1. Use the `start-app.bat` script, or
2. Run the backend and frontend separately:
   - For backend: `cd server && mvn spring-boot:run`
   - For frontend: `cd client && npm run dev`
