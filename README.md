# 🔐 MERN TypeScript Authentication Boilerplate

A modern **MERN (MongoDB, Express, React, Node)** boilerplate with **TypeScript**, **JWT authentication**, **role-based routing**, and **secure cookie handling** — ready for production use.

---

## 🚀 Features

✅ TypeScript across backend & frontend  
✅ JWT access + refresh token system  
✅ Secure HTTP-only cookies  
✅ Role-based routing (`admin` / `user`)  
✅ Centralized Auth Context on frontend  
✅ Auto session restore via `localStorage`  
✅ REST API with Express & MongoDB  
✅ Clean folder structure and modular services

---

## 🧱 Tech Stack

| Layer      | Technology                               |
| ---------- | ---------------------------------------- |
| Frontend   | React + TypeScript + Vite + React Router |
| Backend    | Node.js + Express + TypeScript           |
| Database   | MongoDB (via Mongoose)                   |
| Auth       | JSON Web Tokens (JWT)                    |
| State Mgmt | React Context API                        |
| HTTP       | Axios                                    |

---

## 📁 Folder Structure

📦 project-root
├── server/ # Backend (Express + TypeScript)
│ ├── src/
│ │ ├── controllers/ # Route controllers (authController.ts)
│ │ ├── dto/ # Data transfer objects
│ │ ├── models/ # Mongoose models
│ │ ├── routes/ # Express route definitions
│ │ ├── services/ # Business logic (AuthService.ts)
│ │ ├── utils/ # JWT helpers, database connection
│ │ ├── db.ts # MongoDB connection
│ │ ├── app.ts # Express app setup
│ │ └── server.ts # Entry point
│ └── package.json
│
├── client/ # Frontend (React + TypeScript)
│ ├── src/
│ │ ├── context/ # AuthContext.tsx
│ │ ├── pages/ # /admin/AdminDashboard.tsx, /user/UserDashboard.tsx, Login.tsx
│ │ ├── App.tsx # Route setup
│ │ ├── main.tsx # Entry point
│ │ └── vite-env.d.ts
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ⚙️ Backend Setup

### 1️⃣ Install dependencies

```bash
cd server
npm install
2️⃣ Environment variables
Create a .env file inside /server:

env
Copy code
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/mern_boiler
JWT_ACCESS_SECRET=MySuperSecretAccessKey123!
JWT_REFRESH_SECRET=MySuperSecretRefreshKey456!
ACCESS_TOKEN_EXPIRES_IN=900
REFRESH_TOKEN_EXPIRES_IN=604800
COOKIE_SECURE=false
3️⃣ Start the backend
bash
Copy code
npm run dev
The server runs at http://localhost:4000

🖥️ Frontend Setup
1️⃣ Install dependencies
bash
Copy code
cd client
npm install
2️⃣ Environment variables
Create a .env in /client:

env
Copy code
VITE_API_URL=http://localhost:4000/api
3️⃣ Run the frontend
bash
Copy code
npm run dev
The frontend runs at http://localhost:5173 (or another Vite port)

🔑 Authentication Flow
🧩 Login
User submits email and password.

Backend validates credentials.

Backend returns:

accessToken (JWT)

refreshToken (as cookie)

user object { id, name, email, role }

Frontend stores token & user in localStorage.

🧭 Role-Based Navigation
role === "admin" → navigates to /admin/AdminDashboard

role === "user" → navigates to /user/UserDashboard

🔒 Protected Routes
Use the ProtectedRoute component to restrict access:

tsx
Copy code
<Route
  path="/admin/AdminDashboard"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
If user is not authenticated → redirected to /login.

🚪 Logout
Backend clears cookies.

Frontend clears localStorage.

Redirects to /login.

🔁 Token Lifecycle
Token	Purpose	Expiry	Storage
Access Token	Authenticates API requests	15 minutes	Cookie + LocalStorage
Refresh Token	Issues new access tokens	7 days	Cookie (HttpOnly)

🔍 Example API Endpoints
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user and issue tokens
POST	/api/auth/refresh	Refresh access token
POST	/api/auth/logout	Logout user
GET	/api/protected	Example protected route

🧠 Key Files
🔹 Backend
authController.ts → Handles register, login, refresh, logout.

jwt.ts → Generates & verifies JWT tokens.

AuthService.ts → User logic (hashing, validation).

userModel.ts → Mongoose schema for users.

🔹 Frontend
AuthContext.tsx → Global auth state & login/logout logic.

ProtectedRoute.tsx → Ensures route access only when logged in.

App.tsx → Route definitions.

Login.tsx → Login page.

UserDashboard.tsx / AdminDashboard.tsx → Role-specific pages.

🧰 Scripts
Backend
bash
Copy code
npm run dev       # start dev server with nodemon
npm run build     # compile TypeScript
npm start         # run compiled JS
Frontend
bash
Copy code
npm run dev       # start Vite dev server
npm run build     # build for production
npm run preview   # preview production build
🔮 Next Steps
Add route guards on the backend for API protection.

Extend user roles (e.g. faculty, parent, etc.).

Integrate Google OAuth or GitHub Login.

Connect to a cloud MongoDB (Atlas).

Dockerize backend + frontend for deployment.

```
