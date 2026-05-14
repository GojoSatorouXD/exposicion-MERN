function Filtros({ filtros, setFiltros, categorias }) {
  const handleChange = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  const limpiar = () => setFiltros({ categoria: "", prioridad: "", completada: "" });

  const hayFiltros = filtros.categoria || filtros.prioridad || filtros.completada !== "";

  return (
    <div className="filtros">
      <div className="filtros-grupo">
        <select name="prioridad" value={filtros.prioridad} onChange={handleChange}>
          <option value="">Todas las prioridades</option>
          <option value="alta">🔴 Alta</option>
          <option value="media">🟡 Media</option>
          <option value="baja">🟢 Baja</option>
        </select>

        <select name="categoria" value={filtros.categoria} onChange={handleChange}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <select name="completada" value={filtros.completada} onChange={handleChange}>
          <option value="">Todas</option>
          <option value="false">Pendientes</option>
          <option value="true">Completadas</option>
        </select>

        {hayFiltros && (
          <button className="btn-limpiar" onClick={limpiar}>✕ Limpiar</button>
        )}
      </div>
    </div>
  );
}

export default Filtros;
