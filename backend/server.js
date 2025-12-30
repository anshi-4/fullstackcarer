const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);


// test route
app.get("/", (req, res) => {
  res.send("Skill-to-Career Mapper API is running!");
});

// mongo connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected ✅");
  })
  .catch((err) => {
    console.error("MongoDB connection error ❌", err);
  });

// start server (THIS IS CRITICAL)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
