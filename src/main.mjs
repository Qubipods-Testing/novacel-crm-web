import { crearServidorCrm } from "./server.mjs";

const PORT = Number(process.env.PORT ?? 4102);
const server = crearServidorCrm();

server.listen(PORT, () => {
  console.log(`NovaCel CRM Atención y Retención en http://localhost:${PORT}`);
});
