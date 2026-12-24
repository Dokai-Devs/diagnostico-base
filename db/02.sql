--    - Las tareas vencidas que no están hechas, con su proyecto y su cliente, de la más vieja a la más nueva.   
SELECT t.id as tarea_id, t.titulo as tarea_nombre, t.vence_el, p.nombre as proyecto_nombre, c.nombre as cliente_nombre
FROM tareas t
JOIN proyectos p ON t.proyecto_id = p.id
JOIN clientes c ON p.cliente_id = c.id
WHERE t.vence_el < CURRENT_DATE AND t.estado != 'hecha';
