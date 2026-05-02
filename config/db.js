const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";

let db;

async function connectDB() {
  try {
    if (!db) {
      const client = new MongoClient(uri);
      await client.connect();

      db = client.db("mydb"); 
      console.log("MongoDB connected");
    }

    return db;
  } catch (err) {
    console.log("DB connection error:", err.message);
  }
}

module.exports = connectDB;