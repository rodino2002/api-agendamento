import "dotenv/config";
import app from "./app";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  ====================================
     AGENDAMENTO API
  ====================================
     Servidor: http://localhost:${PORT}
     Ambiente: ${process.env.NODE_ENV || "development"}
     Status: ONLINE
  ====================================
  `);
  return "Servidor rodando na porta " + PORT;
});