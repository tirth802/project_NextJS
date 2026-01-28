import { MongoClient } from "mongodb";

if (!process.env.DATABASE_URL || "mongodb://localhost:27017/my_fullstack_db") {
  throw new Error('Invalid/Missing environment variable: "DATABASE_URL"');
}

const uri = process.env.DATABASE_URL || "mongodb://localhost:27017/my_fullstack_db";
const options = {};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so the connection
  // is preserved during hot module replacement (HMR).
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export the connection to use in your API routes
export default clientPromise;