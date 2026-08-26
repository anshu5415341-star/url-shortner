const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected");

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB disconnected");

      //object.on("eventName", callback);
    });
  } catch (err) {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
    // stops the Node.js process as application
    // can't properly work without MongoDB.
  }
}

module.exports = connectDB;
