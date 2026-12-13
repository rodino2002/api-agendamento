import { Router } from "express";

const router = Router();

router.post("/", (req, res) => {
  const { nome, mensagem } = req.body;

  return res.status(200).json({
    sucesso: true,
    mensagem: "Comunicação com a API realizada com sucesso!",
    dadosRecebidos: {
      nome,
      mensagem,
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;