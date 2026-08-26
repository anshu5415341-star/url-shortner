require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

const errorHandler = require("./middleware/errorHandler.js");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes.js");
const notFound = require("./middleware/notFound");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("URL Shortener API");
});

app.get("/health", (req, res) => {
    const dbStatus = mongoose.connection.readyState;

    res.status(200).json({
        status: "Api is running",
        database: dbStatus === 1 ? "connected" : "disconnected"
    });
});

app.use("/", urlRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log(`Server running on ${PORT}`);
    }
  });
};

startServer();
//server → the actual HTTP server created when you call app.listen()
//.on checks for event
