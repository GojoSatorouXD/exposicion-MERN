import { useState, useEffect } from "react";
import axios from "axios";
import FormularioTarea from "./components/FormularioTarea";
import ListaTareas from "./components/ListaTareas";
import Estadisticas from "./components/Estadisticas";
import Filtros from "./components/Filtros";

const API = "http://localhost:5000/api/tareas";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [filtros, setFiltros] = useState({ categoria: "", prioridad: "", completada: "" });

  useEffect(() => {
    obtenerTareas();
  }, [filtros]);

  const obtenerTareas = async () => {
    try {
      setCargando(true);
      const params = {};
      if (filtros.categoria) params.categoria = filtros.categoria;
      if (filtros.prioridad) params.prioridad = filtros.prioridad;
      if (filtros.completada !== "") params.completada = filtros.completada;
      const { data } = await axios.get(API, { params });
      setTareas(data);
      setError(null);
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setCargando(false);
    }
  };

  const crearTarea = async (datos) => {
    try {
      const { data } = await axios.post(API, datos);
      setTareas([data, ...tareas]);
      setMostrarFormulario(false);
    } catch {
      setError("Error al crear la tarea");
    }
  };

  const toggleCompletada = async (tarea) => {
    try {
      const { data } = await axios.put(`${API}/${tarea._id}`, { completada: !tarea.completada });
      setTareas(tareas.map((t) => (t._id === data._id ? data : t)));
    } catch {
      setError("Error al actualizar la tarea");
    }
  };

  const eliminarTarea = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setTareas(tareas.filter((t) => t._id !== id));
    } catch {
      setError("Error al eliminar la tarea");
    }
  };

  const categorias = [...new Set(tareas.map((t) => t.categoria).filter(Boolean))];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1>📋 Gestor de Tareas</h1>
            <p className="subtitle">Stack MERN — Grupo 8</p>
          </div>
          <button className="btn-nuevo" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
            {mostrarFormulario ? "✕ Cancelar" : "+ Nueva Tarea"}
          </button>
        </div>
      </header>

      <main className="main">
        <Estadisticas tareas={tareas} />

        {mostrarFormulario && (
          <FormularioTarea onCrear={crearTarea} categorias={categorias} />
        )}

        {error && <div className="alerta-error">⚠️ {error}</div>}

        <Filtros filtros={filtros} setFiltros={setFiltros} categorias={categorias} />

        {cargando ? (
          <div className="cargando">
            <div className="spinner"></div>
            <p>Cargando tareas...</p>
          </div>
        ) : (
          <ListaTareas tareas={tareas} onToggle={toggleCompletada} onEliminar={eliminarTarea} />
        )}
      </main>
    </div>
  );
}

export default App;
