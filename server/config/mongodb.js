import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI
    
    if (!mongoUri) {
      throw new Error('MONGODB_URI not defined in .env file')
    }
    
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    })
    
    console.log('✅ MongoDB Connected Successfully')
    return conn
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message)
    throw error
  }
}

export default connectDB
