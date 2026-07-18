# User Management & Authentication System

## Overview

A full-stack User Management and Authentication System built using React, Node.js, Express, and MySQL.

Features include:

* JWT Authentication
* Access Token & Refresh Token
* Password Hashing using bcrypt
* Role-Based Access Control (RBAC)
* User Profile Management
* Admin User Management
* Protected Routes
* Refresh Token Authentication
* Pagination & Search
* Security Middleware

---

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* MySQL
* JWT
* bcryptjs
* Helmet
* CORS
* Express Rate Limit

---

## Project Structure

### Backend

backend/

* src/config
* src/controllers
* src/middleware
* src/routes
* src/utils
* app.js
* server.js

### Frontend

frontend/

* src/api
* src/context
* src/components
* src/pages

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file in backend:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=user_management

JWT_ACCESS_SECRET=my_access_secret_key
JWT_REFRESH_SECRET=my_refresh_secret_key
```

---

## Database Setup

```sql
CREATE DATABASE user_management;

USE user_management;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('admin','user') DEFAULT 'user',
  refreshToken TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Endpoints

### Authentication

* POST /api/auth/register
* POST /api/auth/login
* POST /api/auth/refresh
* POST /api/auth/logout

### User

* GET /api/users/profile
* PUT /api/users/profile
* PUT /api/users/change-password

### Admin

* GET /api/users
* PUT /api/users/:id/role
* DELETE /api/users/:id

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Refresh Token Support
* Logout

### User Management

* View Profile
* Update Profile
* Change Password

### Admin Features

* View Users
* Search Users
* Pagination
* Update Roles
* Delete Users

### Security

* Password Hashing using bcrypt
* Helmet
* CORS
* Rate Limiting
* Protected Routes
* Role-Based Authorization

---

## Default Admin Setup

Run:

```sql
UPDATE users
SET role='admin'
WHERE id=1;
```

Then login again to access the admin panel.

---

## Author

Assignment Submission - User Management & Authentication System