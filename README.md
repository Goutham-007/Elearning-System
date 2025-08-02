E-learning System

A full-stack E-learning web application developed using React.js for the frontend and Spring Boot for the backend. This system enables students to browse available courses, enroll, and access course content, while admins can manage courses and view all enrollments.

Author
J Goutham Raj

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

backend (Spring Boot App)

frontend (React js)

API Endpoints

| Method | Endpoint                                 | Description                                 | Access   |
|--------|------------------------------------------|---------------------------------------------|----------|
| POST   | `/api/auth/register`                     | Register a new user                         | Public   |
| POST   | `/api/auth/login`                        | Login and get JWT token                     | Public   |
| GET    | `/api/student/courses`                   | View all available courses                  | STUDENT  |
| POST   | `/api/student/courses/{id}/enroll`       | Enroll in a course                          | STUDENT  |
| GET    | `/api/student/mycourses`                 | View student’s enrolled courses             | STUDENT  |
| GET    | `/api/student/courses/{id}/lessons`      | Get lessons for an enrolled course          | STUDENT  |
| POST   | `/api/admin/courses`                     | Add a new course                            | ADMIN    |
| PUT    | `/api/admin/courses/{id}`                | Update an existing course                   | ADMIN    |
| DELETE | `/api/admin/courses/{id}`                | Delete a course                             | ADMIN    |
| GET    | `/api/admin/courses`                     | View all courses (admin view)               | ADMIN    |
| POST   | `/api/admin/courses/{id}/lessons`        | Add a lesson to a specific course           | ADMIN    |


Snapshots

Home Page
<img width="862" height="862" alt="image" src="https://github.com/user-attachments/assets/4091e002-0843-4ba5-a812-87940b177ed3" />

Register
<img width="862" height="763" alt="image" src="https://github.com/user-attachments/assets/8e2fd223-2cb2-4b43-85b8-2eae0a078aba" />

Login
<img width="862" height="727" alt="image" src="https://github.com/user-attachments/assets/4d1da937-18f2-45da-9ddf-425450d078cb" />

Admin Dashboard
<img width="862" height="653" alt="image" src="https://github.com/user-attachments/assets/af450808-1de1-4b86-a144-229236b45d25" />

Student Dashboard
<img width="862" height="657" alt="image" src="https://github.com/user-attachments/assets/faafe3bf-b829-417b-bc56-06ae70a99b07" />

