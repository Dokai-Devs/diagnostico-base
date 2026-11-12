import { db } from "./db";

export type ProyectoConCliente = {
  id: number;
  nombre: string;
  estado: "en_curso" | "pausado" | "terminado";
  cliente: string;
  tareas_abiertas: number;
};

/** Cada proyecto con el nombre de su cliente y cuántas tareas le quedan sin terminar. */
export function listarProyectos(): ProyectoConCliente[] {
  return db
    .prepare(
      `SELECT p.id, p.nombre, p.estado, c.nombre AS cliente,
              SUM(CASE WHEN t.estado <> 'hecha' THEN 1 ELSE 0 END) AS tareas_abiertas
         FROM proyectos p
         JOIN clientes c ON c.id = p.cliente_id
         LEFT JOIN tareas t ON t.proyecto_id = p.id
        GROUP BY p.id
        ORDER BY c.nombre, p.nombre`,
    )
    .all() as unknown as ProyectoConCliente[];
}
