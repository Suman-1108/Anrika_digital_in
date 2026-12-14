const path = require("path");
const dotenv = require("dotenv");

// Load backend environment variables cleanly
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = require("./app");
const { connectDatabase, disconnectDatabase } = require("./config/database");
const { seedInitialData } = require("./utils/seedDatabase");

const PORT = Number(process.env.PORT) || 5000;
let server = null;

async function startServer() {
  try {
    await connectDatabase();
    await seedInitialData();

    server = app.listen(PORT, () => {
      console.log(`[Server] ANRIKA Backend API listening on port ${PORT} (${process.env.NODE_ENV || "development"})`);
    });
  } catch (err) {
    console.error("[Server] Failed to start cleanly:", err.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDatabase();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("unhandledRejection", (reason) => {
  console.error("[Process] Unhandled Rejection:", reason instanceof Error ? reason.message : reason);
});

startServer();
