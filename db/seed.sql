-- Datos de ejemplo: negocios inventados para practicar.

INSERT INTO clientes (nombre, email, telefono) VALUES
  ('Panadería La Espiga', 'hola@laespiga.example',NULL),
  ('Estudio Contable Ríos', 'contacto@estudiorios.example',NULL),
  ('Gimnasio Norte', NULL ,NULL),
  ('Veterinaria Patitas', 'turnos@patitas.example', 12345678);

INSERT INTO proyectos (cliente_id, nombre, estado) VALUES
  (1, 'Pedidos por WhatsApp', 'en_curso'),
  (1, 'Menú digital', 'terminado'),
  (2, 'Portal de clientes', 'en_curso'),
  (3, 'Reserva de clases', 'pausado'),
  (4, 'Turnos online', 'en_curso');

INSERT INTO tareas (proyecto_id, titulo, responsable, estado, vence_el) VALUES
  (1, 'Armar el catálogo de productos', 'Franco', 'hecha', '2026-11-02'),
  (1, 'Conectar el número de WhatsApp', 'Mariano', 'en_curso', '2026-11-20'),
  (1, 'Probar un pedido completo', NULL, 'pendiente', '2026-11-25'),
  (2, 'Subir las fotos del menú', 'Franco', 'hecha', '2026-10-15'),
  (3, 'Pantalla de ingreso', 'Mariano', 'hecha', '2026-11-01'),
  (3, 'Listado de comprobantes', 'Franco', 'en_curso', '2026-11-18'),
  (3, 'Descarga en PDF', NULL, 'pendiente', '2026-12-01'),
  (4, 'Calendario de clases', 'Mariano', 'pendiente', '2026-10-30'),
  (5, 'Horarios de atención', 'Franco', 'hecha', '2026-11-05'),
  (5, 'Formulario de turno', 'Mariano', 'en_curso', '2026-11-15'),
  (5, 'Recordatorio por mail', NULL, 'pendiente', '2026-11-28');
