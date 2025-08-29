import mongoose from "mongoose";

export const connectMongo = async(uri = process.env.MONGO_URI) => {
  if(!uri) throw new Error("Missing MongoDB URI");

  // Attach event listener BEfORE connecting
  mongoose.connection.on("connected", () => {
    console.log("✅MongoDB connected");
  });

  mongoose.connection.on("error", (err) => {
    console.error("❌MongoDB connection error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.log("⚠️MongoDB disconnected");
  });

  try {
    await mongoose.connect(uri);
  } catch (err) {
    console.error("Initial MongoDB connection failed:", err);
    throw err;
  }
}