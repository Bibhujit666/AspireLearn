# AspireLearn - E-Learning Platform

AspireLearn is a full-stack online learning platform where users can register, login via OTP verification, enroll in courses, and watch video content.

---

## Features

- OTP-based Authentication (Email Login)
- Course Listing & Enrollment
- Video Player (YouTube Integration)
- User Dashboard
- Profile Section
- Toast Notifications (No alert popups)
- LocalStorage-based fallback system

---

## Tech Stack

### Frontend:
- React.js
- CSS (Custom Styling)
- JavaScript (ES6)

### Backend:
- Spring Boot
- REST APIs

### Database:
- MongoDB

---

##  How It Works

1. User enters email
2. OTP is sent to email
3. User verifies OTP
4. Login successful → Dashboard
5. User enrolls in courses
6. Courses saved in localStorage (fallback)
7. User can start course → Video Player opens

---
## Project Structure
aspirelearn-APP/
│
├── frontend/
│ ├── components/
│ ├── pages/
│ ├── services/
│ └── styles/
│
├── backend/
│ ├── controller/
│ ├── service/
│ ├── model/
│ └── repository/


---

## Installation & Run

### Frontend + Backend:

Frontend:

```bash
cd frontend
npm install
npm start

Backend:

cd backend
mvn spring-boot:run


