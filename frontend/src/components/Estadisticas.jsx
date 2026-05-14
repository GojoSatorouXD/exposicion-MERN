import { isPast } from "date-fns";

function Estadisticas({ tareas }) {
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;
  const vencidas = tareas.filter((t) => !t.completada && t.deadline && isPast(new Date(t.deadline))).length;
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  return (
    <div className="estadisticas">
      <div className="stat-card stat-total">
        <span className="stat-numero">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-card stat-pendientes">
        <span className="stat-numero">{pendientes}</span>
        <span className="stat-label">Pendientes</span>
      </div>
      <div className="stat-card stat-completadas">
        <span className="stat-numero">{completadas}</span>
        <span className="stat-label">Completadas</span>
      </div>
      <div className="stat-card stat-vencidas">
        <span className="stat-numero">{vencidas}</span>
        <span className="stat-label">Vencidas</span>
      </div>
      {total > 0 && (
        <div className="progreso-container">
          <div className="progreso-label">
            <span>Progreso general</span>
            <span>{porcentaje}%</span>
          </div>
          <div className="progreso-barra">
            <div className="progreso-fill" style={{ width: `${porcentaje}%` }}></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Estadisticas;
