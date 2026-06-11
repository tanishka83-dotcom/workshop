const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("MONGO_URI is not defined in environment variables.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      // Mongoose 7+ enables useNewUrlParser and unifiedTopology by default.
      // Add other options here if needed.
    });

    console.log("MongoDB connected successfully.");
  } catch (err) {
    console.error("MongoDB connection failed.");
    console.error("Check your Atlas username, password, and MONGO_URI format.");
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;