import mongoose from "mongoose";



const DBConnection = async () => {
  try {
    console.log("Connecting to MongoDB...");
     
    const url = process.env.MONGO_CONNECTION_URL;

    if (!url) {
      throw new Error("MONGO_CONNECTION_URL is missing");
    }

    console.log("Connecting to MongoDB...");

    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("DATABASE CONNECTED SUCCESSFULLY");
  } catch (error) {
    console.error("MONGODB ERROR DETAILS:", error);
    throw error;
  }
};

export default DBConnection;
