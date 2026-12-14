import { MongoClient, Db } from "mongodb";

/**
 * MongoDB Atlas Connection
 * Strictly loads the connection URI from the MONGODB_URI environment variable.
 * No database credentials or connection strings are hardcoded in the codebase.
 */
const uri = process.env.MONGODB_URI || "";
const dbName = process.env.MONGODB_DB || "Anrika_invo";

const options = {
  serverSelectionTimeoutMS: 8000,
  maxPoolSize: 10,
};

let client: MongoClient | null = null;
let clientPromise: Promise<MongoClient> | null = null;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (uri) {
  if (process.env.NODE_ENV === "development") {
    // In development mode, use a global variable to preserve connection across HMR module reloads
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    // In production mode, avoid using a global variable
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
}

/**
 * Helper to obtain the connected MongoDB Database instance
 */
export async function getDatabase(): Promise<Db> {
  if (!uri || !clientPromise) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }
  const connectedClient = await clientPromise;
  return connectedClient.db(dbName);
}

export default clientPromise;
