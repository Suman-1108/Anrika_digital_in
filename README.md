# ANRIKA DIGITAL INNOVATION — Full-Stack Monorepo

Production architecture separating **Anrika Digital Innovation** into two standalone applications under a unified repository:

```text
Anrika_digital_in/
├── frontend/          # Next.js 15 + React 19 + TypeScript + Tailwind CSS website
├── backend/           # Express.js + Mongoose + MongoDB Atlas (`Anrika_in`) REST API
├── .gitignore
└── README.md
```

---

## Architecture Overview

| Layer | Directory | Technology | Default URL |
| :--- | :--- | :--- | :--- |
| **Frontend Web App** | `frontend/` | Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Axios | `http://localhost:3000` |
| **Backend REST API** | `backend/` | Node.js, Express.js, Mongoose ODM, JWT, Bcrypt, Nodemailer, Gemini AI, Cloudinary | `http://localhost:5000` |
| **Database** | MongoDB Atlas | Database `Anrika_in` (13 collections) | Configured via `backend/.env` |

---

## Quick Start

### 1. Backend Setup (`http://localhost:5000`)

```bash
cd backend
npm install
# Configure backend/.env (see backend/.env.example)
npm run dev
```

Verify API & database health:

```text
GET http://localhost:5000/api/health
```

### 2. Frontend Setup (`http://localhost:3000`)

```bash
cd frontend
npm install
# Ensure frontend/.env.local has NEXT_PUBLIC_API_URL & NEXT_PUBLIC_ADMIN_SLUG
npm run dev
```

---

## Environment Variable Separation

- **`frontend/.env.local`** stores ONLY browser-safe configuration:
  - `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
  - `NEXT_PUBLIC_ADMIN_SLUG=<private-admin-slug>`
- **`backend/.env`** stores all sensitive credentials:
  - `MONGODB_URI`, `MONGODB_DB=Anrika_in`
  - `JWT_SECRET`, `JWT_EXPIRES_IN`
  - `ADMIN_EMAIL`, `ADMIN_PASSCODE`
  - `SMTP_*`, `NOTIFICATION_EMAIL`
  - `GOOGLE_SHEETS_WEBHOOK_URL`
  - `GEMINI_API_KEY`, `GEMINI_MODEL`
  - `CLOUDINARY_*`

> Never commit `.env` or `.env.local` files to Git.

---

## Key Backend API Modules (`/api`)

- `GET /api/health` — Backend service & MongoDB connection state
- `/api/auth` — Admin authentication (`POST /login`, `POST /logout`, `GET /me`, `PATCH /password`, `POST /users`)
- `/api/services`, `/api/projects`, `/api/industries`, `/api/team`, `/api/testimonials`, `/api/faqs`, `/api/blogs` — Full CRUD with public published filtering & admin access control
- `/api/careers` — Active career openings & admin management
- `/api/applications` — Resume upload (`multer` + Cloudinary/local fallback), MongoDB persistence, SMTP alerts, Google Sheets synchronization + retry
- `/api/contact` — Contact enquiry persistence & branded SMTP confirmations
- `/api/newsletter` — Newsletter subscription & status management
- `/api/chatbot/message` — Server-side Google Gemini AI assistant with fallback intent handling
- `/api/admin/dashboard` & `/api/admin/upload` & `/api/settings` — Admin dashboard metrics, media uploads, and studio settings

---

## Verification & Production Builds

```bash
# Frontend check & build
cd frontend
npx tsc --noEmit
npm run build

# Backend production start
cd ../backend
npm start
```
