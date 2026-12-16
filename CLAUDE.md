# NovaCel CRM de Atención y Retención · Reglas del repositorio

- Runtime: Node.js 20+ con módulos ESM (`"type": "module"`), sin dependencias externas de npm.
- Verificación obligatoria antes de abrir PR: `npm run check && npm test`.
- Helpers puros (KPIs, filtros, validaciones) viven en `src/crm-helpers.mjs` con pruebas en `test/crm.test.mjs`.
- La interfaz de consola vive en `src/public/index.html`, `src/public/styles.css` y `src/public/app.js`.
- Mantener consistencia visual con la paleta clara profesional del CRM y accesibilidad básica.
