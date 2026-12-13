import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import testRoutes from "./routers/teste.router";

const apiV1 = "/api/v1";


const app = express();

// Middlewares globais
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota inicial
app.get(`${apiV1}/test-api`, (req:any, res:any) => {
  res.status(200).json({
    sucesso: true,
    mensagem: "Agendamento API está funcionando!",
    versao: "1.0.0",
  });
});


app.get(`${apiV1}/test-api`, testRoutes);

// Health check
app.get("/health", (req: any, res: any) => {
  res.status(200).json({
    sucesso: true,
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

export default app;