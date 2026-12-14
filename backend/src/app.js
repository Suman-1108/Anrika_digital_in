const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

// Load local backend .env if present (never overrides platform-injected Vercel environment variables)
const localEnvPath = path.resolve(__dirname, "../.env");
if (fs.existsSync(localEnvPath)) {
  dotenv.config({ path: localEnvPath });
}

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const { corsOptions } = require("./config/cors");
const { connectDatabase, getConnectionStatus } = require("./config/database");
const { seedInitialData } = require("./utils/seedDatabase");
const { getUploadsBaseDir } = require("./services/uploadService");
const { notFoundHandler, errorHandler } = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const projectRoutes = require("./routes/projectRoutes");
const industryRoutes = require("./routes/industryRoutes");
const careerRoutes = require("./routes/careerRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require("./routes/contactRoutes");
const teamRoutes = require("./routes/teamRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const faqRoutes = require("./routes/faqRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");
const { adminRouter, settingsRouter, chatbotRouter } = require("./routes/adminRoutes");

const app = express();

// Trust Vercel / reverse-proxy headers for accurate rate-limit IPs and secure cookies
app.set("trust proxy", 1);

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// Restricted CORS with credentials for HTTP-only cookies
app.use(cors(corsOptions));

// Ensure MongoDB connection and initial seed on cold starts (e.g. Vercel serverless)
let dbInitPromise = null;
async function ensureDatabaseReady() {
  const status = getConnectionStatus();
  if (status.readyState === 1) return;
  if (!dbInitPromise) {
    dbInitPromise = (async () => {
      await connectDatabase();
      await seedInitialData();
    })().catch((err) => {
      dbInitPromise = null;
      throw err;
    });
  }
  await dbInitPromise;
}

// Global rate limiter for API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: "Too many requests. Please try again later." },
});
app.use("/api", apiLimiter);

// Strict payload limits to defend against oversized request bodies
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

// Fallback static uploads outside `src/` (uses `/tmp` on Vercel when Cloudinary isn't active)
app.use("/uploads", express.static(getUploadsBaseDir()));

// Health endpoint (initializes DB if needed, reports connection state cleanly)
app.get("/api/health", async (req, res) => {
  try {
    await ensureDatabaseReady();
  } catch (err) {
    // Allow health check to report disconnected state rather than crashing
  }
  const db = getConnectionStatus();
  res.status(200).json({
    success: true,
    service: "anrika-backend-api",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    database: {
      state: db.state,
      dbName: db.dbName,
      connected: db.readyState === 1,
    },
  });
});

// Connect database before handling API data routes
app.use("/api", async (req, res, next) => {
  try {
    await ensureDatabaseReady();
    next();
  } catch (err) {
    next(err);
  }
});

// Core REST API modules
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/industries", industryRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api/settings", settingsRouter);
app.use("/api/admin", adminRouter);
app.use("/api/chatbot", chatbotRouter);

// 404 & Centralized error handler
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
