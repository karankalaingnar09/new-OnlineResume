@echo off
echo Starting Spring Boot Application...

REM Check if Maven is installed
where mvn >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo Using Maven...
    mvn clean spring-boot:run
) else (
    echo Maven not found. Please install Maven first.
    echo Download from: https://maven.apache.org/download.cgi
    pause
)