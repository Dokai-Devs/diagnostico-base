// Corre una consulta contra la base y muestra el resultado como tabla.
//   npm run sql -- "SELECT nombre FROM clientes"
//   npm run sql -- consultas/01.sql      (también acepta un archivo .sql)
import { existsSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const arg = process.argv.slice(2).join(" ").trim();
if (!arg) {
  console.error('Pasá una consulta: npm run sql -- "SELECT * FROM clientes"');
  process.exit(1);
}
if (!existsSync("data/app.db")) {
  console.error("Todavía no hay base: corré npm run db:reset (o npm run dev, que la crea).");
  process.exit(1);
}

const query = arg.endsWith(".sql") && existsSync(arg) ? readFileSync(arg, "utf8") : arg;
const db = new DatabaseSync("data/app.db", { readOnly: true });
try {
  const rows = db.prepare(query).all();
  if (rows.length === 0) console.log("(sin filas)");
  else console.table(rows.map((r) => ({ ...r })));
} catch (error) {
  console.error(`Error en la consulta: ${error.message}`);
  process.exit(1);
} finally {
  db.close();
}
