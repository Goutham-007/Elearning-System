E-learning System

A full-stack E-learning web application developed using React.js for the frontend and Spring Boot for the backend. This system enables students to browse available courses, enroll, and access course content, while admins can manage courses and view all enrollments.



Tech Stack

Frontend
React.js (Vite)
Material UI / Tailwind (if used)
Axios for API calls

Backend
Spring Boot (Java)
Spring Security with JWT Authentication
RESTful APIs
MySQL Database



Features

Student
Register/Login (JWT-based)
Browse and enroll in available courses
View enrolled courses with course content/images

Admin
Add, edit, delete courses (with images)
View all student enrollments
Admin-only access routes



Setup Instructions

Backend (Spring Boot)

cd backend
./mvnw spring-boot:run

Frontend (React)

cd frontend
npm install
npm run dev

 Project Structure

Elearning-System
|
backend (Spring Boot App)

|
frontend (React js)
