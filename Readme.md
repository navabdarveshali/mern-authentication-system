# 🔐 MERN Authentication System

A secure and scalable authentication system built with the MERN stack, implementing JWT Authentication, Refresh Tokens, Password Hashing, Protected Routes, and Automatic Token Refresh.

## 🚀 Features

### Authentication

* User Registration (Signup)
* User Login
* Secure Password Hashing using bcrypt
* JWT Access Token Authentication
* Refresh Token Authentication
* Logout Functionality

### Security

* Password Hashing with bcrypt
* JWT Access Tokens
* Refresh Tokens Stored in Database
* Protected Backend Routes
* Protected Frontend Routes
* Request Validation using Zod
* Helmet Security Middleware
* CORS Configuration
* Environment Variable Management

### Backend Best Practices

* MVC Architecture
* Service Layer Pattern
* Global Error Handling
* Graceful Shutdown
* Modular Folder Structure
* MongoDB with Mongoose ODM
* Async/Await Pattern
* Consistent API Responses

### Frontend Features

* React Router
* Auth Context API
* Protected Routes
* Axios Instance
* Request Interceptors
* Response Interceptors
* Automatic Token Refresh
* Persistent Authentication State

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* Context API

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Authentication & Security

* JWT (JSON Web Tokens)
* bcrypt
* Zod
* Helmet
* CORS

---

# 📁 Project Structure

## Backend

```text
backend
│
├── src
│   │
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── auth.controller.js
│   │   └── user.controller.js
│   │
│   ├── middleware
│   │   ├── auth.middleware.js
│   │   └── errorHandler.js
│   │
│   ├── models
│   │   ├── User.model.js
│   │   └── RefreshToken.model.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   │
│   ├── services
│   │   └── auth.service.js
│   │
│   ├── validators
│   │   └── auth.validator.js
│   │
│   ├── utils
│   │   ├── token.utils.js
│   │   ├── AppError.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

## Frontend

```text
frontend
│
├── src
│   │
│   ├── api
│   │   └── axios.js
│   │
│   ├── context
│   │   └── AuthContext.jsx
│   │
│   ├── pages
│   │   ├── Signup.jsx
│   │   ├── Login.jsx
│   │   └── Profile.jsx
│   │
│   ├── routes
│   │   └── ProtectedRoute.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/navabdarveshali/mern-authentication-system.git

cd mern-authentication-system
```

---

# Backend Setup

## Navigate to Backend

```bash
cd backend
```

## Install Dependencies

```bash
npm install
```

## Create Environment Variables

Create a `.env` file:

```env
PORT=8000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_access_token_secret

REFRESH_SECRET=your_refresh_token_secret

CLIENT_URL=http://localhost:5173
```

## Start Backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:8000
```

---

# Frontend Setup

## Navigate to Frontend

```bash
cd frontend
```

## Install Dependencies

```bash
npm install
```

## Start Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 🔑 API Endpoints

## Authentication Routes

### Register User

```http
POST /api/auth/signup
```

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

---

### Login User

```http
POST /api/auth/login
```

Request:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {},
    "accessToken": "",
    "refreshToken": ""
  }
}
```

---

### Refresh Access Token

```http
POST /api/auth/refresh
```

Request:

```json
{
  "refreshToken": "your_refresh_token"
}
```

---

### Logout User

```http
POST /api/auth/logout
```

Request:

```json
{
  "refreshToken": "your_refresh_token"
}
```

---

## User Routes

### Get User Profile

```http
GET /api/users/profile
```

Headers:

```http
Authorization: Bearer ACCESS_TOKEN
```

---

# 🔐 Authentication Flow

## Signup

```text
User
 ↓
Frontend Form
 ↓
Backend Validation
 ↓
Password Hashing
 ↓
MongoDB
 ↓
Success Response
```

## Login

```text
User Login
 ↓
Validate Credentials
 ↓
Generate Access Token
 ↓
Generate Refresh Token
 ↓
Store Refresh Token
 ↓
Return Tokens
```

## Protected Routes

```text
Request
 ↓
JWT Middleware
 ↓
Verify Token
 ↓
Access Granted
```

## Token Refresh

```text
Access Token Expired
 ↓
Axios Interceptor
 ↓
Refresh Token API
 ↓
New Access Token
 ↓
Retry Original Request
```

---

# 🧪 Testing

### Authentication

* Register New User
* Login User
* Invalid Credentials
* Duplicate Email Validation

### Protected Routes

* Access With Token
* Access Without Token
* Invalid Token Handling

### Refresh Tokens

* Refresh Access Token
* Expired Refresh Token
* Logout Flow

---

# 🔒 Security Implementations

* bcrypt Password Hashing
* JWT Authentication
* Refresh Token Strategy
* Zod Validation
* Helmet Security Headers
* CORS Protection
* Environment Variables
* Protected API Endpoints

---

# 📈 Future Enhancements

* Forgot Password
* Reset Password
* Email Verification
* Role-Based Access Control (RBAC)
* Rate Limiting
* OAuth Authentication
* Swagger API Documentation
* Docker Support
* CI/CD Pipeline

---

# 👨‍💻 Author

**Navab Darveshali**

Full Stack Developer (MERN Stack)

* JavaScript
* React.js
* Node.js
* Express.js
* MongoDB

---

# 📄 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute this project for learning and development purposes.
