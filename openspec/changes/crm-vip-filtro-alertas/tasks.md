# Tareas · crm-vip-filtro-alertas

## Serie A · Lógica y pruebas del CRM
- [ ] Agregar `esClienteVip(linea)` y soporte `{ soloAlertas }` en `filtrarLineas` dentro de `src/crm-helpers.mjs`.
- [ ] Agregar pruebas unitarias en `test/crm.test.mjs` verificando clientes VIP y filtrado de líneas suspendidas/bloqueadas.

## Serie B · Interfaz de consola CRM
- [ ] Mostrar insignia **VIP** en cada fila de suscriptores y en el perfil 360° en `src/public/app.js` y `src/public/styles.css`.
- [ ] Agregar botón toggle **Solo alertas** en `src/public/index.html` conectado en `src/public/app.js` con conteo visible.
- [ ] Verificar con `npm run check && npm test` que todas las pruebas pasan en verde.
