import { MongoClient } from 'mongodb'

let cachedClient = null
let cachedDb = null

/**
 * Returns a cached MongoDB database handle for Vercel serverless functions.
 */
export async function getDb() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    return null
  }

  if (cachedDb && cachedClient) {
    return cachedDb
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
  })
  await client.connect()

  const dbName = process.env.MONGODB_DB || 'portfolio'
  const db = client.db(dbName)

  cachedClient = client
  cachedDb = db
  return db
}
