const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let cachedDb = null;

async function getDb() {
  if (cachedDb) return cachedDb;

  await client.connect();
  const db = client.db();
  cachedDb = db;
  return db;
}

module.exports = { getDb };
