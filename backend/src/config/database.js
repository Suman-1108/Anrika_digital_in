   const mongoose = require("mongoose");

let cachedConnection = null;

/**
 * Connects to MongoDB Atlas database `Anrika_in` via Mongoose.
 * Ensures a single pooled connection is reused and never logs credentials.
 */
async function connectDatabase() {
  if (mongoose.connection.readyState === 1 && cachedConnection) {
    return cachedConnection;
  }

  const uri = (process.env.MONGODB_URI || "").trim();
  const dbName = (process.env.MONGODB_DB || "Anrika_in").trim();

  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  mongoose.set("strictQuery", true);

  cachedConnection = await mongoose.connect(uri, {
    dbName,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
  });

  console.log(`[MongoDB] Connected cleanly to database "${dbName}"`);
  return cachedConnection;
}

async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    cachedConnection = null;
    console.log("[MongoDB] Connection closed gracefully.");
  }
}

function getConnectionStatus() {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return {
    state: states[mongoose.connection.readyState] || "unknown",
    readyState: mongoose.connection.readyState,
    dbName: mongoose.connection.name || process.env.MONGODB_DB || "Anrika_in",
  };
}

module.exports = {
  connectDatabase,
  disconnectDatabase,
  getConnectionStatus,
};
