# Employee Management CRUD (React + Node.js + MySQL/XAMPP)

This project includes:
- `frontend/` - React (Vite) app
- `backend/` - Node.js + Express REST API
- `database.sql` - MySQL schema for XAMPP phpMyAdmin

## 1) Setup MySQL with XAMPP
1. Start **Apache** and **MySQL** in XAMPP Control Panel.
2. Open phpMyAdmin (`http://localhost/phpmyadmin`).
3. Import `database.sql`.

## 2) Configure backend
1. Go to `backend/`.
2. Copy `.env.example` to `.env`.
3. Update values if needed (for XAMPP default, `root` with blank password is common).

## 3) Run backend
```bash
cd backend
npm install
npm run dev
```
API base URL: `http://localhost:5000/api/employees`

## 4) Run frontend
```bash
cd frontend
npm install
npm run dev
```
Open the URL from Vite (usually `http://localhost:5173`).

## Features
- Create employee
- Read/list employees
- Update employee
- Delete employee
