import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoURI =
  process.env.NODE_ENV === "development"
    ? process.env.MONGO_DB_LOCAL_URL
    : process.env.MONGO_DB;

export const connectDB = async () => {
  if (!mongoURI) {
    console.error("MongoDB URI is not defined in environment variables!");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI);
    console.log(`MongoDB connected: ${mongoURI}`);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
