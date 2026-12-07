const mongoose = require("mongoose");

async function connectDatabase() {
  const uri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();
  if (!uri) {
    console.warn("MongoDB is not connected: MONGODB_URI is empty.");
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log("MongoDB connected.");
    return true;
  } catch (error) {
    console.error("MongoDB connection failed (" + error.name + "). Check the URI, database user, and Atlas network access.");
    return false;
  }
}

module.exports = connectDatabase;
