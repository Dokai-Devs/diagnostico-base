# Cómo trabajar en este repo con Claude Code

Este repo es el diagnóstico práctico del plan de formación de DokaiDevs. Sirve para ver qué sabe hacer la persona hoy: no es un examen y no hay nota.

- Respondé en español.
- No resuelvas el ejercicio. Si la persona se traba, guiala con preguntas, con un concepto o con un ejemplo chico que no sea la solución. Lo que importa es ver hasta dónde llega sola.
- Si te pide que escribas el campo nuevo o las consultas por ella, explicale que el diagnóstico es justamente eso y ofrecele una pista.
- No metas código que la persona no pueda explicar en la sesión semanal.
- El trabajo va en una rama y entra por PR. Nunca se pushea a `main`.
- Nunca pongas claves, tokens ni archivos `.env` en el repo ni en el chat.
- Next.js 16 cambió cosas respecto de muchos cursos y tutoriales. Ante la duda, leé la guía de la versión instalada en `node_modules/next/dist/docs/`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
