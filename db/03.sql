-- - Por cada cliente, cuántas tareas sin terminar tiene sumando todos sus proyectos.
SELECT c.nombre as cliente_nombre, COUNT(t.id) as tareas_sin_terminar
FROM clientes c
JOIN proyectos p ON c.id = p.cliente_id
JOIN tareas t ON p.id = t.proyecto_id
WHERE t.estado != 'hecha'
GROUP BY c.id, c.nombre;