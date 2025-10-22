require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const projectRoutes = require("./routes/projects");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Mongo connected"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("🚀 Server running on port", PORT));
