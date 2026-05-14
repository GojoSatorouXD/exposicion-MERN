const express = require("express");
const router = express.Router();
const Tarea = require("../models/Tarea");

router.get("/", async (req, res) => {
  try {
    const { categoria, prioridad, completada } = req.query;
    const filtro = {};
    if (categoria) filtro.categoria = categoria;
    if (prioridad) filtro.prioridad = prioridad;
    if (completada !== undefined) filtro.completada = completada === "true";

    const tareas = await Tarea.find(filtro).sort({ deadline: 1, createdAt: -1 });
    res.json(tareas);
  } catch (err) {
    res.status(500).json({ mensaje: "Error al obtener tareas" });
  }
});

router.post("/", async (req, res) => {
  const { titulo, descripcion, prioridad, categoria, deadline, correoUsuario } = req.body;

  if (!titulo) return res.status(400).json({ mensaje: "El título es requerido" });

  try {
    const tarea = new Tarea({ titulo, descripcion, prioridad, categoria, deadline, correoUsuario });
    const guardada = await tarea.save();
    res.status(201).json(guardada);
  } catch (err) {
    res.status(500).json({ mensaje: "Error al crear tarea" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const actualizada = await Tarea.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizada) return res.status(404).json({ mensaje: "Tarea no encontrada" });
    res.json(actualizada);
  } catch (err) {
    res.status(500).json({ mensaje: "Error al actualizar tarea" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const eliminada = await Tarea.findByIdAndDelete(req.params.id);
    if (!eliminada) return res.status(404).json({ mensaje: "Tarea no encontrada" });
    res.json({ mensaje: "Tarea eliminada" });
  } catch (err) {
    res.status(500).json({ mensaje: "Error al eliminar tarea" });
  }
});

module.exports = router;
