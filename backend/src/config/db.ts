import mongoose from "mongoose";

export const connectDb = async () => {
  const url = process.env.MONGO_URL;
  if (!url) {
    throw new Error("MongoDB connection URL is not defined");
  }
  const connection = await mongoose.connect(url);
  if (!connection) {
    throw new Error("MongoDB connection failed");
  }
  console.log("MongoDB connected");
};
