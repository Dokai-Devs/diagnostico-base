import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const FILE = path.join(process.cwd(), "data", "app.db");

/** Abre la base. Si todavía no existe, la crea con db/schema.sql y le carga los datos de ejemplo de db/seed.sql. */
function open() {
  const isNew = !existsSync(FILE);
  mkdirSync(path.dirname(FILE), { recursive: true });
  const db = new DatabaseSync(FILE);
  db.exec("PRAGMA foreign_keys = ON;");
  if (isNew) {
    db.exec(readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));
    db.exec(readFileSync(path.join(process.cwd(), "db", "seed.sql"), "utf8"));
  }
  return db;
}

// En desarrollo Next vuelve a cargar los módulos con cada cambio: se guarda una sola conexión para no abrir una por recarga.
const globalForDb = globalThis as unknown as { db?: DatabaseSync };
export const db = globalForDb.db ?? open();
if (process.env.NODE_ENV !== "production") globalForDb.db = db;
