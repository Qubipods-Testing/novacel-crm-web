# Diseño técnico · Etiqueta VIP y filtro Solo alertas

## Archivos afectados
- `src/crm-helpers.mjs`: ampliar `filtrarLineas(lineas, consulta, { soloAlertas = false })` y agregar helper `esClienteVip(linea)`.
- `src/public/index.html`: agregar botón toggle `#alertsFilterBtn` debajo del buscador en el panel de suscriptores.
- `src/public/styles.css`: estilos `.badge.vip` (dorado/índigo distinguible) y `.filter-toggle.active`.
- `src/public/app.js`: renderizar insignia `VIP` en lista y detalle 360°, y conectar el estado del toggle `soloAlertas` al render de la lista.
- `test/crm.test.mjs`: pruebas para `esClienteVip` y `filtrarLineas(..., { soloAlertas: true })`.
