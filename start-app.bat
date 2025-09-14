@echo off
echo Starting Resume Builder Application...
echo.

echo Starting Spring Boot Backend...
start "Backend" cmd /k "cd /d springapp && mvnw spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting React Frontend...
start "Frontend" cmd /k "cd /d reactapp && npm start"

echo.
echo Both applications are starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:8081
echo.
pause