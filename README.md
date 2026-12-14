# HR PayMaster

A full-stack **HR & Payroll Management** web application built with the MERN stack (MongoDB, Express.js, React, Node.js). It provides employee self-service dashboards alongside an admin panel for user management, query resolution, attendance tracking, payroll handling, and customer/employee submissions (enquiries, complaints, and feedback).

## Features

- **Employee Portal**
  - Registration, login, and profile editing
  - Submit and track HR/support queries across Pending, Processing, and Completed states
  - View salary records and personal attendance history
- **Admin Panel**
  - Admin login and overview dashboard
  - View all registered employees and query counts
  - Triage and transition queries (`pen` → `pro` → `com`)
  - Create, send, edit, and delete salary records
  - Create, update, and delete attendance records (`Present`, `Absent`, `Leave`)
  - Review submitted feedback, enquiries, and complaints

## Tech Stack

- **Backend:** Node.js, Express.js, Mongoose (MongoDB), CORS, dotenv
- **Frontend:** React 18, React Router v6, Bootstrap 5, React Bootstrap, Recharts, FontAwesome
- **Deployment:** Vercel configuration included (`backend/vercel.json`)

## Project Structure

```text
HR_PAYMASTER/
├── .github/workflows/ci.yml   # GitHub Actions CI workflow
├── backend/
│   ├── database/db.js         # MongoDB connection helper
│   ├── models/                # Mongoose schemas (User, Admin, Query, Salary, Attendance, etc.)
│   ├── routes/                # Express route modules
│   ├── utils/                 # Shared Express router helpers
│   ├── test/                  # Node.js built-in test suite
│   ├── index.js               # Express app entry point & Vercel export
│   └── .env.example
└── frontend/
    ├── public/
    ├── src/
    │   ├── adminpanel/        # Admin dashboard, payroll, attendance, query & feedback views
    │   ├── userapp/           # Employee dashboard, salary, attendance, and query views
    │   ├── components/        # Public pages, auth forms, navigation, and shared UI
    │   └── App.js             # React Router configuration
    └── .env.example
```

## Getting Started

### Prerequisites

- Node.js 18+ (tested on Node 26)
- MongoDB instance (local or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update MONGO_URI in .env
npm run dev
```

The API server runs on `http://localhost:8000` by default (configurable via `PORT`).

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

The React app runs on `http://localhost:3000`.

## Running Tests

```bash
# Backend tests (no live MongoDB required)
cd backend
npm test

# Frontend tests
cd frontend
CI=true npm test
```

## Main API Endpoints

| Resource | Base Path | Key Endpoints |
| :--- | :--- | :--- |
| Health | `/health` | `GET /health` |
| Users | `/` | `POST /`, `POST /login`, `GET /`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Admin | `/admin` | `POST /adminlogin`, `GET /getallpen`, `GET /getallpro`, `GET /getallcomp`, `GET /changetopro/:id`, `GET /changetocomp/:id`, `GET /getquerycounts` |
| Queries | `/` | `GET /getquery`, `POST /addquery`, `GET /getpenquery/:id`, `GET /getproquery/:id`, `GET /getcomquery/:id`, `PUT /updatequery/:id`, `DELETE /deletequery/:id`, `PATCH /raisetopen/:id` |
| Salary | `/sal` | `POST /`, `GET /getsal`, `GET /getsal/:id`, `PATCH /send/:id`, `PATCH /edit/:id`, `DELETE /delete/:id` |
| Attendance | `/api/attendance` | `POST /`, `GET /`, `GET /user/:employeeId`, `PUT /:id`, `DELETE /:id` |
| Submissions | `/complaint`, `/enquiry`, `/feedback` | `POST /submit`, `GET /` |
