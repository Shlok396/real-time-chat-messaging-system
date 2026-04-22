import mongoose from "mongoose";

const URI = process.env.MONGODB_URI || "mongodb://localhost:27017/chatdb";

(async () => {
  try {
    await mongoose.connect(URI);
    console.log('MongoDB connected to', URI);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    process.exit(1);
  }
})();
