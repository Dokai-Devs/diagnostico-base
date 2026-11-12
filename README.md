# Diagnóstico práctico: app de base

La app de la clase "Diagnóstico práctico" de Dokaidemy, el plan de formación de DokaiDevs. Es una lista de clientes, proyectos y tareas de negocios inventados. Sirve para ver qué sabés hacer hoy, así no repetís lo que ya dominás. **No es un examen: no hay nota.**

Está hecha con Next.js 16 y TypeScript. La base es SQLite y viene adentro de Node, así que no hay que instalar ninguna base de datos.

## Qué necesitás

- **Node 22.13 o más nuevo.** Bajá la versión LTS de https://nodejs.org. Para ver la que tenés: `node -v`.
- **Git.**

## Cómo levantarla

```bash
git clone https://github.com/Dokai-Devs/diagnostico-base.git
cd diagnostico-base
npm install
npm run dev
```

Abrí http://localhost:3000. La primera vez se crea la base en `data/app.db` con los datos de ejemplo.

Node avisa `ExperimentalWarning: SQLite is an experimental feature`: es normal, no es un error.

## Qué hay adentro

| Archivo | Qué tiene |
| --- | --- |
| `db/schema.sql` | Las tablas: `clientes`, `proyectos` y `tareas`. |
| `db/seed.sql` | Los datos de ejemplo. |
| `lib/db.ts` | La conexión a la base. |
| `lib/clientes.ts`, `lib/proyectos.ts` | Las consultas que usa cada pantalla. |
| `app/page.tsx` | Clientes: el formulario para agregar uno y el listado. |
| `app/proyectos/page.tsx` | Proyectos, con su cliente y cuántas tareas les quedan. |
| `consultas/` | Tus consultas SQL. Hay un ejemplo. |

## Comandos

- `npm run dev`: levanta la app en http://localhost:3000.
- `npm run db:reset`: borra la base y la vuelve a crear con `db/schema.sql` y `db/seed.sql`. Se pierde lo que cargaste. En Windows, pará `npm run dev` antes de correrlo.
- `npm run sql -- "SELECT * FROM clientes"`: corre una consulta y muestra el resultado como tabla. También acepta un archivo: `npm run sql -- consultas/00-ejemplo.sql`.
- `npm run typecheck`: revisa los tipos de TypeScript.

## Qué tenés que hacer

Son los pasos de la clase. Trabajá en una rama (`diagnostico/tu-nombre`) y abrí un PR contra `main` cuando termines. Si no tenés permiso para pushear acá, hacé un fork.

1. **Levantarla en local** siguiendo los pasos de arriba.
2. **Sumar un campo de punta a punta.** Elegí un dato que les falte a los clientes (el teléfono, por ejemplo) y hacé que aparezca en los tres lugares:
   - la columna en la base (`db/schema.sql`, y si querés también en `db/seed.sql`);
   - el campo en el formulario de Clientes;
   - la columna en el listado.
3. **Escribir tres consultas SQL con joins.** Guardá cada una en `consultas/01.sql`, `02.sql` y `03.sql`, con el resultado copiado como comentario abajo. Unas preguntas para arrancar (podés cambiarlas):
   - Por cada cliente, cuántas tareas sin terminar tiene sumando todos sus proyectos.
   - Las tareas vencidas que no están hechas, con su proyecto y su cliente, de la más vieja a la más nueva.
   - Por cada responsable, cuántas tareas terminó y para cuántos clientes distintos trabajó.
4. **Contarlo en la sesión semanal**: qué hiciste, por qué y qué te costó.

Para cerrar, mandá a revisión la tarea de la clase en la plataforma con el link a tu rama o tu PR.
