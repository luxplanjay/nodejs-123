import mongoose from "mongoose";
import { Student } from "../models/student.js";

export async function connectMongoDB() {
  try {
    const mongoUrl = process.env.MONGO_URL;
    await mongoose.connect(mongoUrl);
    await Student.syncIndexes();
    console.log("✅ MongoDB connection success!");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
