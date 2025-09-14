@echo off
echo Starting Spring Boot Backend...
cd /d D:\Project\springapp

REM Check if Java is available
java -version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo Java not found. Please install Java 17 or higher.
    pause
    exit /b 1
)

REM Compile and run the simple Spring Boot app
echo Compiling Java files...
javac -cp ".;lib/*" -d target/classes src/main/java/com/examly/springapp/SpringappApplication.java

if %ERRORLEVEL% neq 0 (
    echo Compilation failed. Downloading Spring Boot JAR...
    if not exist lib mkdir lib
    curl -o lib/spring-boot-starter-web-3.1.0.jar https://repo1.maven.org/maven2/org/springframework/boot/spring-boot-starter-web/3.1.0/spring-boot-starter-web-3.1.0.jar
    echo Please run the script again after download completes.
    pause
    exit /b 1
)

echo Starting Spring Boot application on port 8080...
java -cp "target/classes;lib/*" com.examly.springapp.SpringappApplication

pause