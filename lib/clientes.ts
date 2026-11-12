import { db } from "./db";

export type Cliente = {
  id: number;
  nombre: string;
  email: string | null;
  creado_en: string;
};

export function listarClientes(): Cliente[] {
  return db.prepare("SELECT id, nombre, email, creado_en FROM clientes ORDER BY nombre").all() as unknown as Cliente[];
}

export function crearCliente(datos: { nombre: string; email: string | null }) {
  db.prepare("INSERT INTO clientes (nombre, email) VALUES (?, ?)").run(datos.nombre, datos.email);
}
