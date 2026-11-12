import { connection } from "next/server";
import { listarProyectos } from "@/lib/proyectos";

const ESTADOS = { en_curso: "En curso", pausado: "Pausado", terminado: "Terminado" } as const;

export default async function ProyectosPage() {
  await connection();
  const proyectos = listarProyectos();

  return (
    <>
      <h1>Proyectos</h1>
      <table>
        <thead>
          <tr>
            <th>Proyecto</th>
            <th>Cliente</th>
            <th>Estado</th>
            <th>Tareas abiertas</th>
          </tr>
        </thead>
        <tbody>
          {proyectos.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.cliente}</td>
              <td>{ESTADOS[p.estado]}</td>
              <td>{p.tareas_abiertas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
