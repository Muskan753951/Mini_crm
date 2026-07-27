import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    
    if (!mongoURI) {
      console.warn('WARNING: MONGO_URI is not defined in environment variables. Falling back to local mongodb://localhost:27017/mini_crm');
    }

    const conn = await mongoose.connect(mongoURI || 'mongodb://localhost:27017/mini_crm');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('Backend server will continue running without database connection.');
  }
};

export default connectDB;
