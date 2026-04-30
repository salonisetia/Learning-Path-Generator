const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      console.error("ERROR: MONGO_URI is not defined in your .env file.");
      process.exit(1);
    }

    const conn = await mongoose.connect(uri);
    
    console.log(`MongoDB Connected successfully`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;