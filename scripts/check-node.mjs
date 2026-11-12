// La base es SQLite y viene adentro de Node (`node:sqlite`): no hay que instalar nada más, pero hace falta Node 22.13 o más nuevo.
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 13)) {
  console.error(`\nEsta app necesita Node 22.13 o más nuevo y tenés ${process.versions.node}.`);
  console.error("Instalá la versión LTS desde https://nodejs.org y volvé a probar.\n");
  process.exit(1);
}
