import 'dotenv/config';           
import mongoose from 'mongoose';

let cached = globalThis.__mongooseConn;
if (!cached) {
  cached = globalThis.__mongooseConn = { conn: null, promise: null };
}

export async function connectToDatabase() {
 
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGO_DB_NAME;

  if (!uri) throw new Error('MONGODB_URI is missing');

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      dbName,
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export function dbStatus() {
  // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
  return mongoose.connection.readyState;
}
