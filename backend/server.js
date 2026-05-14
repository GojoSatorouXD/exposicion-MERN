const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const tareasRoutes = require("./routes/tareas");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tareas", tareasRoutes);

app.get("/", (req, res) => {
  res.json({ mensaje: "API MERN funcionando ✅" });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Conectado a MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ Error MongoDB:", err.message));
