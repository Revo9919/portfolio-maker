import mongoose from "mongoose";

// Mongoose returns at once when it is already connected or connecting.
export default function db() {
  return mongoose.connect(process.env.DATABASE, { serverSelectionTimeoutMS: 5000 });
}
