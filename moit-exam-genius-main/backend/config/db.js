
const mongoose = require('mongoose');
require('dotenv').config({ path: './.env' });

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log('MongoDB URI not provided - running without database (YouTube API only)');
      return;
    }
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected...');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.log('Continuing without database - YouTube API will still work');
    // Don't exit the process, just log the error
  }
};

module.exports = connectDB;
