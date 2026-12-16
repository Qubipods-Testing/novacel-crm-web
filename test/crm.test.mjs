import test from "node:test";
import assert from "node:assert/strict";
import { calcularKpisCrm, filtrarLineas, validarCortesia } from "../src/crm-helpers.mjs";
import { crearServidorCrm } from "../src/server.mjs";

test("calcularKpisCrm resume líneas activas, tickets abiertos y volumen", () => {
  const kpis = calcularKpisCrm(
    [{ estado: "activa" }, { estado: "suspendida" }, { estado: "activa" }],
    [{ estado: "abierto" }, { estado: "resuelto" }],
    [{ monto: 10 }, { monto: 15.5 }]
  );
  assert.equal(kpis.activas, 2);
  assert.equal(kpis.suspendidasOBloqueadas, 1);
  assert.equal(kpis.ticketsAbiertos, 1);
  assert.equal(kpis.volumenRecargasUsd, 25.5);
});

test("filtrarLineas y validarCortesia aplican reglas operativas del CRM", () => {
  const resultado = filtrarLineas(
    [
      { msisdn: "5550101001", titular: "María López", plan: "Prepago Libre", estado: "activa" },
      { msisdn: "5550103003", titular: "Ana Torres", plan: "Prepago Libre", estado: "suspendida" }
    ],
    "suspendida"
  );
  assert.equal(resultado.length, 1);
  assert.equal(resultado[0].msisdn, "5550103003");

  assert.equal(validarCortesia(5, "Demora en recarga").valida, true);
  assert.equal(validarCortesia(25, "Demora en recarga").valida, false);
  assert.equal(validarCortesia(5, "ok").valida, false);
});

test("servidor CRM sirve /health y consola HTML", async () => {
  const server = crearServidorCrm({ apiUrl: "http://localhost:4100" });
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  try {
    const health = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(health.status, 200);
    const home = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.match(html, /Consola de Atención y Retención/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
