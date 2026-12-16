export function calcularKpisCrm(lineas = [], tickets = [], recargas = []) {
  return {
    totalLineas: lineas.length,
    activas: lineas.filter((l) => l.estado === "activa").length,
    suspendidasOBloqueadas: lineas.filter((l) => l.estado !== "activa").length,
    ticketsAbiertos: tickets.filter((t) => t.estado !== "resuelto").length,
    volumenRecargasUsd: Number(recargas.reduce((acc, tx) => acc + Number(tx.monto ?? 0), 0).toFixed(2))
  };
}

export function filtrarLineas(lineas = [], consulta = "") {
  const q = String(consulta ?? "").trim().toLowerCase();
  if (!q) return lineas;
  return lineas.filter(
    (l) =>
      l.msisdn.includes(q) ||
      l.titular.toLowerCase().includes(q) ||
      l.plan.toLowerCase().includes(q) ||
      l.estado.toLowerCase().includes(q)
  );
}

export function validarCortesia(monto, motivo) {
  const valor = Number(monto);
  if (!Number.isFinite(valor) || valor <= 0 || valor > 10) {
    return { valida: false, error: "El monto de cortesía debe estar entre $0.01 y $10.00." };
  }
  if (!motivo || String(motivo).trim().length < 5) {
    return { valida: false, error: "Escribe un motivo de al menos 5 caracteres." };
  }
  return { valida: true, error: null };
}
