# 🔐 SecureAuth — MERN Authentication System

A full-stack authentication and user profile management application built using the MERN stack, featuring JWT authentication, HTTP-only cookies, Argon2 password hashing and protected API routes.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

---

## 📌 Project Overview

SecureAuth demonstrates how authentication and user session management work in a MERN application, from registering a user and hashing passwords to protecting private routes and managing authenticated requests.

## 🚧 Development Status

| Module | Status |
|--------|--------|
| Backend Development | ✅ Core APIs completed |
| Frontend Development | 🔜 Planned |
| API Integration | ⏳ Pending |
| Deployment | ⏳ Pending |

## ✨ Features

- 🔑 User registration and login
- 🔒 Password hashing using Argon2
- 🎟️ JWT-based authentication
- 🍪 HTTP-only cookie management
- 🛡️ Origin-based CSRF protection
- 🚧 Protected API endpoints
- 👤 User profile management
- ✏️ Partial profile updates using PATCH
- ✅ Input validation and error handling
- 🚪 User logout

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| 🎨 Frontend (Planned) | React.js, Vite, Bootstrap 5 |
| ⚙️ Backend | Node.js, Express.js |
| 🗄️ Database | MongoDB, Mongoose |
| 🔐 Authentication | JSON Web Token (JWT) |
| 🔒 Password Security | Argon2 |
| 🔌 Middleware | CORS, Cookie Parser |
| 🧪 API Testing | Postman |
| 📦 Version Control | Git, GitHub |

---

## 📂 Project Structure

```text
SecureAuth/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── csrfMiddleware.js
│   ├── models/
│   │   └── user.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
├── frontend/
├── .gitignore
└── README.md
```

---

## 🏗️ Backend Architecture

```mermaid
flowchart TD
    A[React / Postman] --> B[Express Server]
    B --> C[Global Middleware]
    C --> D[Authentication Routes]
    C --> E[User Routes]

    D --> F[Auth Controller]
    E --> G[Authentication Middleware]
    G --> H[User Controller]

    F --> I[User Model]
    H --> I
    G --> I
    I --> J[(MongoDB)]

    style A fill:#17365d,color:#fff
    style B fill:#17365d,color:#fff
    style C fill:#583c86,color:#fff
    style G fill:#583c86,color:#fff
    style F fill:#176347,color:#fff
    style H fill:#176347,color:#fff
    style J fill:#176347,color:#fff
```

## 🔄 Authentication Flow

```mermaid
flowchart TD
    A[User Registration] --> B[Hash Password with Argon2]
    B --> C[(MongoDB)]

    D[User Login] --> E[Verify Credentials]
    E --> F[Generate JWT]
    F --> G[HTTP-only Cookie]

    G --> H[Protected API Request]
    H --> I{Valid JWT and User?}

    I -->|Yes| J[Access Profile]
    I -->|No| K[401 Unauthorized]

    J --> L[View or Update Profile]
    J --> M[Logout]
    M --> N[Clear Cookie]

    style C fill:#176347,color:#fff
    style F fill:#583c86,color:#fff
    style G fill:#885512,color:#fff
    style J fill:#176347,color:#fff
    style K fill:#902c36,color:#fff
```

---

## 🌐 API Endpoints

**Base URL:** `http://localhost:3000/api`

### 🔑 Authentication Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| 🟠 POST | `/auth/register` | Register a new user |
| 🟠 POST | `/auth/login` | Authenticate user |
| 🟠 POST | `/auth/logout` | Clear authentication cookie |

### 👤 User Routes

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| 🟢 GET | `/users/profile` | Retrieve profile | 🔒 Yes |
| 🟣 PATCH | `/users/profile` | Update profile | 🔒 Yes |

---

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js
- npm
- MongoDB
- Git

### 1️⃣ Clone the repository

```bash
git clone https://github.com/KrishnaaBhavsar/SecureAuth.git
cd SecureAuth
```

### 2️⃣ Install backend dependencies

```bash
cd backend
npm install
```

### 3️⃣ Configure environment variables

Create a `.env` file inside the backend directory.

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/secureauth
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_generated_secret
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

Generate a random JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

> ⚠️ Never commit your `.env` file or JWT secret to GitHub.

### 4️⃣ Start the backend server

Ensure MongoDB is running locally.

```bash
node index.js
```

Alternatively, use Nodemon during development.

```bash
npx nodemon index.js
```

The server will run at `http://localhost:3000`.

---

## 🧪 API Testing

### 📝 Register User

`POST /api/auth/register`

```json
{
    "name": "abc james",
    "email": "abc@example.com",
    "password": "ExamplePassword@123"
}
```

### 🔑 Login User

`POST /api/auth/login`

```json
{
    "email": "abc@example.com",
    "password": "ExamplePassword@123"
}
```

Successful authentication sets an HTTP-only JWT cookie.

### 👤 Get Profile

`GET /api/users/profile`

Returns the authenticated user's profile.

### ✏️ Update Profile

`PATCH /api/users/profile`

```json
{
    "name": "abc james",
    "bio": "Full Stack Developer"
}
```

### 🚪 Logout

`POST /api/auth/logout`

Clears the authentication cookie from the current client.

### 📌 Postman Configuration

Include the following header for state-changing requests during local testing.

| Key | Value |
|-----|-------|
| Origin | `http://localhost:5173` |

Ensure Postman's cookie jar is enabled when testing protected routes.

---

## 🛡️ Security Implementation

| Security Feature | Purpose |
|-----------------|---------|
| 🔒 Argon2 | Hash passwords before storage |
| 🎟️ JWT | Verify authenticated requests |
| 🍪 HTTP-only Cookies | Prevent direct JavaScript access to tokens |
| 🛡️ CSRF Middleware | Validate request origins |
| 🌐 CORS | Control cross-origin browser access |
| ⏰ Token Expiration | Limit authentication token lifetime |
| ✅ Input Validation | Reject invalid request data |
| 🚧 Protected Routes | Restrict access to authenticated users |
| 🔍 Field Allowlisting | Prevent unauthorized profile field updates |

> Logout removes the current client's cookie. Previously issued JWTs remain valid until expiration.

---

## 📡 HTTP Status Codes

| Status | Meaning |
|--------|---------|
| 🟢 200 | Request successful |
| 🟢 201 | Resource created |
| 🟠 400 | Invalid request data |
| 🔴 401 | Authentication failed |
| 🔴 403 | Untrusted request origin |
| 🟠 409 | Email already registered |
| 🔴 500 | Internal server error |

---

## 🗺️ Development Roadmap

### Backend

- [x] Express server configuration
- [x] MongoDB connection
- [x] User schema and model
- [x] User registration
- [x] Password hashing
- [x] User login
- [x] JWT authentication
- [x] Cookie management
- [x] Authentication middleware
- [x] CSRF protection
- [x] Get user profile
- [x] Update user profile
- [x] User logout
- [ ] Final testing and cleanup

### Frontend

- [ ] React and Vite setup
- [ ] Registration page
- [ ] Login page
- [ ] User dashboard
- [ ] Edit profile page
- [ ] Authentication state management
- [ ] Protected routes
- [ ] Axios integration
- [ ] Responsive design
- [ ] Deployment

---

## 💡 Key Learning Outcomes

- RESTful API design and MVC architecture
- Authentication and authorization fundamentals
- Password hashing and verification
- JWT generation and validation
- Cookie-based authentication
- Express middleware execution
- CSRF protection and CORS
- MongoDB document management
- Partial resource updates using PATCH
- API testing and debugging

---

## 🔮 Future Enhancements

- 📧 Email verification
- 🔑 Forgot and reset password
- 🔄 Refresh token rotation
- 🔐 Google OAuth integration
- 🚦 Login rate limiting
- 📱 Multi-device session management
- 🛡️ Two-factor authentication

---

## 👩‍💻 Author

**Krishna Bhavsar**

[![GitHub](https://img.shields.io/badge/GitHub-KrishnaaBhavsar-181717?style=for-the-badge&logo=github)](https://github.com/KrishnaaBhavsar)

---

⭐ If you find this project helpful, consider giving it a star!
