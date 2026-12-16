# Especificación · Consola CRM VIP y Alertas

## Requisitos

### REQ-VIP-01: Insignia visible para suscriptores VIP
El CRM DEBE mostrar una insignia **VIP** en la lista de suscriptores y en el encabezado del perfil 360° cuando `linea.segmento === "vip"`.

#### Escenario: Suscriptor VIP visible en lista y detalle
- **Dado** que la línea `5550104004` tiene `segmento: "vip"`
- **Cuando** el agente abre la consola CRM y selecciona la línea
- **Entonces** la insignia **VIP** aparece tanto en la lista lateral como junto al nombre en el perfil 360°.

### REQ-ALERT-01: Filtro rápido «Solo alertas»
El CRM DEBE ofrecer un botón **Solo alertas** que filtre la lista mostrando únicamente líneas con estado `suspendida` o `bloqueada`, combinable con la búsqueda de texto.

#### Escenario: Filtrar líneas con alerta operativa
- **Dado** que existen 4 líneas activas, 1 suspendida y 1 bloqueada
- **Cuando** el agente activa el filtro **Solo alertas**
- **Entonces** la lista muestra únicamente las 2 líneas con alerta (`5550103003` y `5550106006`).
