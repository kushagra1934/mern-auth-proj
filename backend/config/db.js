import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "MERNauthentication",
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Failed to conenct");
  }
};


export default connectDb