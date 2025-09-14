@echo off
echo Starting Spring Boot Backend...
cd /d D:\Project\springapp

REM Use Maven wrapper
if exist mvnw.cmd (
    echo Using Maven wrapper...
    mvnw.cmd spring-boot:run
    goto :end
)

REM Try system Maven
where mvn >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo Using system Maven...
    mvn spring-boot:run
    goto :end
)

echo Maven not found. Please install Maven or use Maven wrapper.
pause

:end