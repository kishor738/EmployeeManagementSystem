import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/elms';
  const dbName = process.env.MONGO_DB_NAME || 'elms';

  mongoose.set('strictQuery', false);

  if (!uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  await mongoose.connect(uri, {
    dbName,
  });

  const connectionType = uri.startsWith('mongodb+srv') ? 'MongoDB Atlas' : 'Local MongoDB';
  console.log(`${connectionType} connected to database: ${dbName}`);
};

export default connectDB;
