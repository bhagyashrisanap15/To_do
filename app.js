const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// api routes
app.use("/api/todos", require("./routers/todoRoutes"));
app.use("/api/auth", require("./routers/authRoutes"));

// database
mongoose
  .connect(process.env.MONGODB_URI) // ✅ FIX HERE
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

// server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});







