import express from "express";
import { getCadastros, postCadastro } from "./controller/cadastroController.js";
import { getInformacoes, postInformacao } from "./controller/informacoesController.js";

const router = express.Router();

// Rotas cadastro
router.get("/cadastro", getCadastros);
router.post("/cadastro", postCadastro);

// Rotas informacoes
router.get("/informacoes", getInformacoes);
router.post("/informacoes", postInformacao);

export default router;
