# Ethara AI Assignment

Team Task Management is a full-stack task and project management application built using React, Vite, Node.js, Express, TypeScript, and MongoDB.

---

# Project Structure

```txt
Ethara.ai/
├── frontend/
└── backend/
```

---

# Tech Stack

## Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Shadcn UI
- Axios

## Backend

- Node.js
- Express
- TypeScript
- MongoDB
- JWT Authentication
- bcrypt

---

# Local Setup

## 1. Clone Repository

```bash
git clone https://github.com/sagaryadav99/TeamTaskManager.git
cd Ethara.ai
```

---

# Backend Setup

## Go into backend folder

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create `.env` file

Create a `.env` file inside `backend/`

```env
PORT=3000
DB_STRING=your_mongodb_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

## Run backend

```bash
npm run build
npm start
```

Backend will run on:

```txt
http://localhost:3000
```

---

# Frontend Setup

## Open new terminal

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Create `.env` file

Create `.env` inside `frontend/`

```env
VITE_BACKEND_URL=http://localhost:3000
```

## Run frontend

```bash
npm run dev
```

Frontend will run on:

```txt
http://localhost:5173
```

---

# Available Scripts

## Backend

```bash
npm run build
```

Compiles TypeScript files.

```bash
npm start
```

Runs compiled backend.

```bash
npm run dev
```

Builds and starts backend.

---

## Frontend

```bash
npm run dev
```

Starts Vite development server.

```bash
npm run build
```

Builds frontend for production.

```bash
npm run preview
```

Previews production build.

---

# Environment Variables

## Backend `.env`

| Variable     | Description               |
| ------------ | ------------------------- |
| PORT         | Backend server port       |
| DB_STRING    | MongoDB connection string |
| JWT_SECRET   | JWT secret                |
| FRONTEND_URL | Frontend URL for CORS     |

---

## Frontend `.env`

| Variable         | Description     |
| ---------------- | --------------- |
| VITE_BACKEND_URL | Backend API URL |

---

# Deployment

Frontend and backend are deployed separately using Railway.

- Backend deployed as one Railway service
- Frontend deployed as another Railway service

---

# Notes

- Backend uses Express and MongoDB.
- Frontend communicates with backend using Axios.
- CORS is configured in backend.
- Authentication is implemented using JWT.
