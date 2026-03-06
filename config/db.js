import mongoose from "mongoose";

export default async function connectDB(uri) {
  if (!uri) throw new Error("Mongo URI is missing. Check .env");
  await mongoose.connect(uri);
  console.log("MongoDB Connected ✅");
}