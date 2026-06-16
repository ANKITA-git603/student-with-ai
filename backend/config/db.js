const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/eduverse';
  
  try {
    // Set connection timeout parameters for fast fallback detection
    mongoose.set('strictQuery', false);
    
    console.log("⏳ Attempting to connect to MongoDB...");
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000, // Fail fast if MongoDB is not running (3 seconds)
    });
    
    process.env.DB_MOCK_ACTIVE = 'false';
    console.log(`🔌 Database connected successfully: ${mongoURI}`);
  } catch (error) {
    console.log("⚠️ ======================================================= ⚠️");
    console.log("⚠️  MongoDB connection failed! Details:", error.message);
    console.log("⚠️  ACTIVATE FALLBACK: EduVerse is entering Adaptive In-Memory DB Mode.");
    console.log("⚠️  All login, registration, and sessions will operate smoothly in memory.");
    console.log("⚠️ ======================================================= ⚠️");
    
    process.env.DB_MOCK_ACTIVE = 'true';
  }
};

module.exports = connectDB;
