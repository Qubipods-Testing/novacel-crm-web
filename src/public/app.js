const API_URL = window.NOVACEL_CONFIG?.apiUrl ?? "http://localhost:4100";
const AGENTE = "Sofía Ramírez";

let lineas = [];
let tickets = [];
let recargas = [];
let seleccionada = null;
let filtroTexto = "";

const kpisBar = document.getElementById("kpisBar");
const searchInput = document.getElementById("searchInput");
const subscriberList = document.getElementById("subscriberList");
const detailPane = document.getElementById("detailPane");
const reloadBtn = document.getElementById("reloadBtn");

function fmtMoney(v) {
  return `$${Number(v ?? 0).toFixed(2)}`;
}

async function cargarTodo() {
  const [resLineas, resTickets, resRecargas] = await Promise.all([
    fetch(`${API_URL}/api/lineas`),
    fetch(`${API_URL}/api/crm/tickets`),
    fetch(`${API_URL}/api/recargas`)
  ]);
  lineas = (await resLineas.json()).lineas ?? [];
  tickets = (await resTickets.json()).tickets ?? [];
  recargas = (await resRecargas.json()).recargas ?? [];

  renderKpis();
  renderLista();
  if (seleccionada) {
    await cargarDetalle(seleccionada.msisdn);
  } else if (lineas.length > 0) {
    await cargarDetalle(lineas[0].msisdn);
  }
}

function renderKpis() {
  const activas = lineas.filter((l) => l.estado === "activa").length;
  const conAlerta = lineas.filter((l) => l.estado !== "activa").length;
  const ticketsAbiertos = tickets.filter((t) => t.estado !== "resuelto").length;
  const volumen = recargas.reduce((acc, tx) => acc + Number(tx.monto ?? 0), 0);

  kpisBar.innerHTML = `
    <div class="kpi-card"><span>Líneas activas</span><strong>${activas} / ${lineas.length}</strong></div>
    <div class="kpi-card"><span>Suspendidas / Bloqueadas</span><strong>${conAlerta}</strong></div>
    <div class="kpi-card"><span>Tickets abiertos</span><strong>${ticketsAbiertos}</strong></div>
    <div class="kpi-card"><span>Volumen de recargas</span><strong>${fmtMoney(volumen)}</strong></div>
  `;
}

function renderLista() {
  const q = filtroTexto.trim().toLowerCase();
  const visibles = lineas.filter(
    (l) =>
      !q ||
      l.msisdn.includes(q) ||
      l.titular.toLowerCase().includes(q) ||
      l.plan.toLowerCase().includes(q) ||
      l.estado.toLowerCase().includes(q)
  );

  subscriberList.innerHTML = visibles
    .map(
      (l) => `
      <li>
        <button type="button" class="sub-item ${seleccionada?.msisdn === l.msisdn ? "active" : ""}" data-msisdn="${l.msisdn}">
          <div>
            <strong>${l.titular}</strong>
            <small>${l.msisdn} · ${l.plan}</small>
          </div>
          <span class="badge ${l.estado}">${l.estado}</span>
        </button>
      </li>
    `
    )
    .join("");

  for (const btn of subscriberList.querySelectorAll("[data-msisdn]")) {
    btn.addEventListener("click", () => cargarDetalle(btn.dataset.msisdn));
  }
}

async function cargarDetalle(msisdn) {
  const res = await fetch(`${API_URL}/api/lineas/${encodeURIComponent(msisdn)}`);
  const data = await res.json();
  seleccionada = data.linea;
  renderLista();
  renderDetalle();
}

function renderDetalle(mensaje = null) {
  if (!seleccionada) return;
  const l = seleccionada;
  const puedeReactivar = l.estado === "suspendida";

  detailPane.innerHTML = `
    <div class="detail-header">
      <div>
        <h2>${l.titular}</h2>
        <div style="color:#64748b; font-size:14px;">
          ${l.msisdn} · ${l.plan} · Antigüedad: ${l.antiguedadMeses} meses
        </div>
        ${l.motivoSuspension ? `<div style="color:#b45309; font-size:13px; margin-top:4px;">Motivo: ${l.motivoSuspension}</div>` : ""}
      </div>
      <div style="display:flex; gap:8px; align-items:center;">
        <span class="badge ${l.estado}">${l.estado}</span>
        ${puedeReactivar ? `<button id="reactivarBtn" class="btn-warn" type="button">Reactivar línea</button>` : ""}
      </div>
    </div>

    ${mensaje ? `<div class="feedback ${mensaje.tipo}">${mensaje.texto}</div>` : ""}

    <div class="stats-row">
      <div class="stat-box"><span>Saldo disponible</span><strong>${fmtMoney(l.saldo)}</strong></div>
      <div class="stat-box"><span>Datos disponibles</span><strong>${Number(l.datosGb).toFixed(1)} GB</strong></div>
      <div class="stat-box"><span>Recargas registradas</span><strong>${(l.recargas ?? []).length}</strong></div>
    </div>

    <div class="section-grid">
      <div class="sub-panel">
        <h3>Aplicar recarga de cortesía (tope $10)</h3>
        <form id="cortesiaForm" class="form-stack">
          <input id="cortesiaMonto" type="number" step="0.5" min="1" max="10" placeholder="Monto USD (ej. 5)" required />
          <input id="cortesiaMotivo" type="text" placeholder="Motivo (ej. Compensación por demora)" required />
          <button type="submit" class="btn-primary" ${l.estado !== "activa" ? "disabled" : ""}>Aplicar cortesía</button>
        </form>
      </div>

      <div class="sub-panel">
        <h3>Tickets de soporte</h3>
        <ul class="mini-list">
          ${
            (l.tickets ?? []).length === 0
              ? `<li>Sin tickets abiertos para esta línea.</li>`
              : l.tickets
                  .map(
                    (tk) => `
                  <li>
                    <div>
                      <strong>${tk.id}</strong> · ${tk.asunto}
                      <div><span class="badge ${tk.estado}">${tk.estado}</span></div>
                    </div>
                    ${
                      tk.estado !== "resuelto"
                        ? `<button type="button" class="btn-sm" data-resolve-tk="${tk.id}">Resolver</button>`
                        : ""
                    }
                  </li>
                `
                  )
                  .join("")
          }
        </ul>
      </div>
    </div>

    <div class="sub-panel" style="margin-top:16px;">
      <h3>Historial reciente de recargas</h3>
      <ul class="mini-list">
        ${
          (l.recargas ?? []).length === 0
            ? `<li>Sin recargas registradas en el período.</li>`
            : l.recargas
                .slice(0, 5)
                .map(
                  (tx) => `
                <li>
                  <div><strong>${tx.concepto}</strong> <small style="color:#64748b">(${tx.canal} · ${tx.id})</small></div>
                  <strong>${fmtMoney(tx.monto)}</strong>
                </li>
              `
                )
                .join("")
        }
      </ul>
    </div>
  `;

  const reactivarBtn = document.getElementById("reactivarBtn");
  if (reactivarBtn) {
    reactivarBtn.addEventListener("click", async () => {
      const res = await fetch(`${API_URL}/api/crm/reactivar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ msisdn: l.msisdn, agente: AGENTE })
      });
      const data = await res.json();
      await cargarTodo();
      renderDetalle({ tipo: res.ok ? "ok" : "err", texto: data.mensaje ?? data.message });
    });
  }

  const cortesiaForm = document.getElementById("cortesiaForm");
  if (cortesiaForm) {
    cortesiaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const monto = Number(document.getElementById("cortesiaMonto").value);
      const motivo = document.getElementById("cortesiaMotivo").value.trim();
      const res = await fetch(`${API_URL}/api/crm/cortesia`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ msisdn: l.msisdn, monto, motivo, agente: AGENTE })
      });
      const data = await res.json();
      if (res.ok) {
        await cargarTodo();
        renderDetalle({ tipo: "ok", texto: `Cortesía aplicada (${data.transaccion.id}).` });
      } else {
        renderDetalle({ tipo: "err", texto: data.message });
      }
    });
  }

  for (const btn of detailPane.querySelectorAll("[data-resolve-tk]")) {
    btn.addEventListener("click", async () => {
      await fetch(`${API_URL}/api/crm/tickets/${encodeURIComponent(btn.dataset.resolveTk)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: "resuelto" })
      });
      await cargarTodo();
      renderDetalle({ tipo: "ok", texto: `Ticket ${btn.dataset.resolveTk} marcado como resuelto.` });
    });
  }
}

searchInput.addEventListener("input", () => {
  filtroTexto = searchInput.value;
  renderLista();
});

reloadBtn.addEventListener("click", cargarTodo);

cargarTodo();
