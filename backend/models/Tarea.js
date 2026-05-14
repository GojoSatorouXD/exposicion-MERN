const mongoose = require("mongoose");

const TareaSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descripcion: { type: String, trim: true, default: "" },
    prioridad: { type: String, enum: ["alta", "media", "baja"], default: "media" },
    categoria: { type: String, trim: true, default: "General" },
    deadline: { type: Date, default: null },
    completada: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tarea", TareaSchema);
