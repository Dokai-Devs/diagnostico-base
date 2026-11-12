// Borra la base y la vuelve a crear con db/schema.sql y db/seed.sql. Se pierden los datos que cargaste.
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const file = "data/app.db";
mkdirSync("data", { recursive: true });
for (const f of [file, `${file}-wal`, `${file}-shm`]) if (existsSync(f)) rmSync(f);

const db = new DatabaseSync(file);
db.exec("PRAGMA foreign_keys = ON;");
db.exec(readFileSync("db/schema.sql", "utf8"));
db.exec(readFileSync("db/seed.sql", "utf8"));
db.close();
console.log("Base creada de nuevo en data/app.db con los datos de ejemplo.");
