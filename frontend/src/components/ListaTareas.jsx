import { formatDistanceToNow, isPast, isWithinInterval, addHours } from "date-fns";
import { es } from "date-fns/locale";

const PRIORIDAD = {
  alta: { label: "Alta", color: "#e53e3e", bg: "#fff5f5" },
  media: { label: "Media", color: "#d69e2e", bg: "#fffff0" },
  baja: { label: "Baja", color: "#38a169", bg: "#f0fff4" },
};

function getEstadoDeadline(deadline) {
  if (!deadline) return null;
  const fecha = new Date(deadline);
  if (isPast(fecha)) return { texto: "Vencida", clase: "deadline-vencida" };
  if (isWithinInterval(new Date(), { start: new Date(), end: addHours(fecha, 1) })) {
    return { texto: `Vence en ${formatDistanceToNow(fecha, { locale: es })}`, clase: "deadline-urgente" };
  }
  return { texto: `Vence en ${formatDistanceToNow(fecha, { locale: es })}`, clase: "deadline-ok" };
}

function TareaItem({ tarea, onToggle, onEliminar }) {
  const prioridad = PRIORIDAD[tarea.prioridad] || PRIORIDAD.media;
  const estadoDeadline = getEstadoDeadline(tarea.deadline);

  return (
    <div className={`tarea-card ${tarea.completada ? "completada" : ""}`}>
      <div className="tarea-izquierda">
        <button className="btn-check" onClick={() => onToggle(tarea)}>
          {tarea.completada ? "✅" : "⬜"}
        </button>
        <div className="tarea-info">
          <h3 className="tarea-titulo">{tarea.titulo}</h3>
          {tarea.descripcion && <p className="tarea-desc">{tarea.descripcion}</p>}
          <div className="tarea-meta">
            <span className="badge-categoria">📁 {tarea.categoria}</span>
            <span className="badge-prioridad" style={{ color: prioridad.color, background: prioridad.bg }}>
              ● {prioridad.label}
            </span>
            {estadoDeadline && (
              <span className={`badge-deadline ${estadoDeadline.clase}`}>
                ⏰ {estadoDeadline.texto}
              </span>
            )}
          </div>
        </div>
      </div>
      <button className="btn-eliminar" onClick={() => onEliminar(tarea._id)}>🗑️</button>
    </div>
  );
}

function ListaTareas({ tareas, onToggle, onEliminar }) {
  if (tareas.length === 0) {
    return (
      <div className="vacio">
        <p>🎉 No hay tareas aquí</p>
        <small>¡Crea una nueva tarea para comenzar!</small>
      </div>
    );
  }

  const pendientes = tareas.filter((t) => !t.completada);
  const completadas = tareas.filter((t) => t.completada);

  return (
    <div className="lista-container">
      {pendientes.length > 0 && (
        <section>
          <h3 className="seccion-titulo">Pendientes ({pendientes.length})</h3>
          {pendientes.map((t) => <TareaItem key={t._id} tarea={t} onToggle={onToggle} onEliminar={onEliminar} />)}
        </section>
      )}
      {completadas.length > 0 && (
        <section>
          <h3 className="seccion-titulo">Completadas ({completadas.length})</h3>
          {completadas.map((t) => <TareaItem key={t._id} tarea={t} onToggle={onToggle} onEliminar={onEliminar} />)}
        </section>
      )}
    </div>
  );
}

export default ListaTareas;
