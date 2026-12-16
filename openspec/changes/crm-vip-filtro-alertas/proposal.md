# Propuesta · Etiqueta «Cliente VIP» y filtro «Solo alertas» en CRM

## Problema
Los agentes de atención al cliente en `novacel-crm-web` no distinguen de un vistazo a los suscriptores con segmento `vip` ni pueden aislar rápidamente las líneas suspendidas o bloqueadas que requieren seguimiento prioritario.

## Solución propuesta
1. Mostrar una insignia destacada **VIP** junto al titular de los suscriptores con `segmento === "vip"` tanto en la lista lateral como en el encabezado del perfil 360°.
2. Agregar un botón de filtro rápido **Solo alertas** junto al buscador para listar únicamente líneas cuyo estado sea `suspendida` o `bloqueada`, mostrando el conteo de alertas activas.
3. Cubrir el nuevo filtro con pruebas unitarias en `test/crm.test.mjs`.

## Fuera de alcance
- Cambios en `novacel-recargas-api` o en las reglas de elegibilidad VIP.
