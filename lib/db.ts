import mongoose from "mongoose";

const cache = globalThis as typeof globalThis & { mongoosePromise?: Promise<typeof mongoose> };

export function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  cache.mongoosePromise ??= mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }).catch((err) => {
    cache.mongoosePromise = undefined; // allow a retry on the next request
    throw err;
  });
  return cache.mongoosePromise;
}
