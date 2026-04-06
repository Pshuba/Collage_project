 
 # Smart Student Attendance & Leave Management System

A web-based system built for the MCA project that manages **student attendance**, **leave requests**, and **role-based login panels** for **Students**, **Teachers**, and **Admins**.

This project includes:  
✔ Separate login pages  
✔ Role-based redirection  
✔ Student leave application  
✔ Backend API using Node.js (Express)  
✔ MySQL database integration  
✔ Frontend using HTML, CSS, JavaScript, Axios  

---

## 🚀 Features Completed

### ✅ **1. Login System**
- Three separate login pages:
  - `student_login.html`
  - `teacher_login.html`
  - `admin_login.html`
- Login verified via backend API:  
  **POST `/login`**
- After successful login:
  - Student → `student.html`
  - Teacher → `teacher.html`
  - Admin → `admin.html`
- `localStorage` stores:
  - `userType`
  - `userName`

---

### ✅ **2. Student Panel**
File: `student.html`

Features:
- Displays logged-in student's name.
- "Apply for Leave" button loads a leave form dynamically.
- Submit leave request using:  
  **POST `/leave/apply`**
- Fully working leave submission.

---

### 🟡 **3. Teacher Panel (Partial)**
Planned features:
- Review student leave requests  
- Approve / Reject leaves  
- Mark attendance  
- View attendance records

---

### 🟡 **4. Admin Panel (Partial)**
Planned features:
- Manage users  
- Generate reports  
- Handle system logs  
- View all attendance & leave data  

---

## 🗄 Database Structure (MySQL)

### **Table: users**
| Field     | Type            |
|-----------|-----------------|
| id        | INT (Primary Key) |
| username  | VARCHAR         |
| password  | VARCHAR         |
| role      | ENUM('student','teacher','admin') |

### **Table: leave_requests**
| Field        | Type      |
|--------------|-----------|
| id           | INT (Primary Key) |
| student_name | VARCHAR   |
| leave_date   | DATE      |
| reason       | TEXT      |
| status       | ENUM('pending','approved','rejected') |

---

## 🖥 Backend API (Working)

### **1. POST `/login`**
Validates login and returns:
```json
{
  "status": "success",
  "userType": "student/teacher/admin",
  "name": "Student Name"
}

2. POST /leave/apply

Inserts a student's leave request into MySQL.

📁 Project Structure (Recommended)
project-folder/
│
├── attendance_leave_backend_server.js
├── package.json
├── README.md
│
├── /frontend/
│     ├── login.html
│     ├── student.html
│     ├── teacher.html
│     ├── admin.html
│     ├── apply_leave.html (optional)
│     ├── css/
│     ├── js/
│
└── /sql/
      ├── database.sql

▶ How to Run the Project
1️⃣ Install Dependencies
npm install

2️⃣ Start Backend
node attendance_leave_backend_server.js


Runs on:
👉 http://localhost:3000

3️⃣ Open Any Login Page in Browser
student_login.html
teacher_login.html
admin_login.html

📌 Notes

All login pages use the same backend.

Student leave application is fully functional.

Teacher and Admin modules can be expanded later.

The project is ready for submission.

🎓 Author

Shubham Mehra
MCA Project — Smart Attendance & Leave Management System


