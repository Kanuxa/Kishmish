import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB);
    console.log(`Successfully connected to mongoDB`);
  } catch (e) {
    console.error(`ERROR: ${e.message}`);
    process.exit(1);
  }
};

export default connectDB;