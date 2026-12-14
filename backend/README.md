# ANRIKA DIGITAL INNOVATION — Backend API

Standalone Node.js + Express.js + Mongoose ODM REST API serving **Anrika Digital Innovation**.

## Architecture

- **Database**: MongoDB Atlas (`Anrika_in`) via Mongoose connection pooling (`src/config/database.js`)
- **Security**: Helmet, CORS credentials allowlist (`FRONTEND_URL`), Express Rate Limiter, HTTP-only JWT cookies, Bcrypt password hashing, Role-Based Access Control (`super_admin`, `admin`), Zod payload validation
- **Integrations**:
  - **Nodemailer** (Gmail SMTP) for contact & career acknowledgements and studio notifications
  - **Google Apps Script Webhook** for secondary Google Sheets application syncing (after MongoDB save)
  - **Google Gemini AI** (`@google/generative-ai`) for server-side chatbot responses
  - **Cloudinary + Multer** for validated image and resume uploads

## Directory Layout

```text
backend/
├── src/
│   ├── config/        # database, cloudinary, cors
│   ├── models/        # 13 Mongoose schemas
│   ├── controllers/   # Request handlers & CRUD factory
│   ├── routes/        # Modular Express routers
│   ├── middleware/    # Auth, RBAC, upload, validation, errors
│   ├── services/      # Email, Google Sheets, Gemini, Upload, Notifications
│   ├── validators/    # Zod request schemas
│   ├── utils/         # API responses & database seeding/migration
│   ├── app.js         # Express middleware & routes
│   └── server.js      # Bootstraps DB, seed & HTTP listener
├── .env.example
├── package.json
└── README.md
```

## Scripts

- `npm run dev` — Run with Nodemon on port `5000`
- `npm start` — Run with Node.js in production
