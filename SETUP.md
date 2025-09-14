# Resume Builder Application Setup

## Overview
A modern full-stack resume builder application with React frontend and Spring Boot backend.

## Features
- ✨ Modern, responsive UI with high-level CSS styling
- 🔐 User authentication (Login/Signup)
- 📝 Interactive resume form with real-time preview
- 💾 Save resumes to database
- 📄 PDF export functionality
- 🎨 Professional design with gradients and animations

## Quick Start

### Option 1: Use the Startup Script
1. Double-click `start-app.bat` to start both applications automatically

### Option 2: Manual Setup

#### Backend (Spring Boot)
```bash
cd springapp
mvnw spring-boot:run
```
Backend will run on: http://localhost:8080

#### Frontend (React)
```bash
cd reactapp
npm install
npm start
```
Frontend will run on: http://localhost:8081

## Application URLs
- **Frontend**: http://localhost:8081
- **Backend API**: http://localhost:8080/api/resumes
- **H2 Database Console**: http://localhost:8080/h2-console

## API Endpoints
- `POST /api/resumes` - Save a resume
- `GET /api/resumes` - Get all resumes
- `GET /api/resumes/{id}` - Get specific resume
- `DELETE /api/resumes/{id}` - Delete resume
- `GET /api/resumes/{id}/pdf` - Download resume as PDF

## Database Configuration
The application uses H2 in-memory database for development:
- **URL**: jdbc:h2:mem:testdb
- **Username**: sa
- **Password**: password

## Technology Stack
- **Frontend**: React 18, React Router, Axios, Modern CSS
- **Backend**: Spring Boot, Spring Data JPA, H2 Database
- **Styling**: Custom CSS with gradients, animations, and responsive design

## Usage
1. Visit http://localhost:8081
2. Sign up for a new account or login
3. Use the Resume Builder to create your resume
4. Save and download as PDF

## Features Implemented
- ✅ Frontend-Backend connection
- ✅ High-level CSS styling with modern design
- ✅ Responsive layout
- ✅ Form validation
- ✅ Real-time preview
- ✅ Database integration
- ✅ PDF export
- ✅ Authentication flow