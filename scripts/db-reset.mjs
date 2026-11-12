// Borra la base y la vuelve a crear con db/schema.sql y db/seed.sql. Se pierden los datos que cargaste.
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const file = "data/app.db";
mkdirSync("data", { recursive: true });
try {
  for (const f of [file, `${file}-wal`, `${file}-shm`]) if (existsSync(f)) rmSync(f);
} catch (error) {
  // En Windows no se puede borrar un archivo abierto: la app lo tiene abierto mientras corre npm run dev.
  if (error.code === "EPERM" || error.code === "EBUSY") {
    console.error("\nNo se pudo borrar la base porque la app la está usando. Pará npm run dev (Ctrl+C) y volvé a probar.\n");
    process.exit(1);
  }
  throw error;
}

const db = new DatabaseSync(file);
db.exec("PRAGMA foreign_keys = ON;");
db.exec(readFileSync("db/schema.sql", "utf8"));
db.exec(readFileSync("db/seed.sql", "utf8"));
db.close();
console.log("Base creada de nuevo en data/app.db con los datos de ejemplo.");
