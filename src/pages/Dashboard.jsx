import { useState } from 'react';
import { Link } from 'react-router-dom';
import { menu } from './menu';

export default function Dashboard() {

  const [visitas, setVisitas] = useState(0);
  const [activo, setActivo] = useState(false);
  const [tareas, setTareas] = useState(0);

  return (
    <main>

      <h1>Dashboard</h1>

      {menu.map(({ to, label }) => (
        <Link key={to} to={to}>
          <button>{label}</button>
        </Link>
      ))}

      <div>
        <h2>Visitas: {visitas}</h2>
        <button onClick={() => setVisitas(visitas + 1)}>
          Agregar visita
        </button>
      </div>

      <div>
        <h2>Estado: {activo ? 'Activo' : 'Inactivo'}</h2>
        <button onClick={() => setActivo(!activo)}>
          Cambiar estado
        </button>
      </div>

      <div>
        <h2>Tareas completadas: {tareas}</h2>
        <button onClick={() => setTareas(tareas + 1)}>
          Completar tarea
        </button>
      </div>

    </main>
  );
}