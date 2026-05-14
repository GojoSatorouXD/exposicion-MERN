import { useState } from "react";

const CATEGORIAS_DEFAULT = ["General", "Trabajo", "Estudio", "Personal", "Salud"];

function FormularioTarea({ onCrear, categorias }) {
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    prioridad: "media",
    categoria: "General",
    deadline: "",
  });
  const [categoriaPersonalizada, setCategoriaPersonalizada] = useState(false);

  const todasCategorias = [...new Set([...CATEGORIAS_DEFAULT, ...categorias])];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim()) return;
    onCrear(form);
    setForm({ titulo: "", descripcion: "", prioridad: "media", categoria: "General", deadline: "" });
  };

  return (
    <div className="formulario-card">
      <h2>Nueva Tarea</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <div className="campo">
          <label>Título *</label>
          <input name="titulo" value={form.titulo} onChange={handleChange} placeholder="¿Qué necesitas hacer?" required />
        </div>

        <div className="campo">
          <label>Descripción</label>
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Detalles opcionales..." rows={2} />
        </div>

        <div className="fila-doble">
          <div className="campo">
            <label>Prioridad</label>
            <select name="prioridad" value={form.prioridad} onChange={handleChange}>
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Media</option>
              <option value="baja">🟢 Baja</option>
            </select>
          </div>

          <div className="campo">
            <label>Categoría</label>
            {categoriaPersonalizada ? (
              <div className="input-group">
                <input name="categoria" value={form.categoria} onChange={handleChange} placeholder="Nueva categoría" />
                <button type="button" className="btn-text" onClick={() => setCategoriaPersonalizada(false)}>←</button>
              </div>
            ) : (
              <div className="input-group">
                <select name="categoria" value={form.categoria} onChange={handleChange}>
                  {todasCategorias.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="button" className="btn-text" onClick={() => setCategoriaPersonalizada(true)}>+</button>
              </div>
            )}
          </div>
        </div>

        <div className="campo">
          <label>⏰ Fecha límite</label>
          <input type="datetime-local" name="deadline" value={form.deadline} onChange={handleChange} />
        </div>

        <button type="submit" className="btn-primary">Crear Tarea</button>
      </form>
    </div>
  );
}

export default FormularioTarea;
