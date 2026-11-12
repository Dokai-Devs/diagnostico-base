-- Ejemplo para probar el comando, sin join: los clientes que no tienen email.
-- npm run sql -- consultas/00-ejemplo.sql
SELECT id, nombre
  FROM clientes
 WHERE email IS NULL;
