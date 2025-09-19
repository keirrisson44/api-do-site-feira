import { listarInformacoes, criarInformacao } from "../repository/informacoesRepository.js";

export const getInformacoes = async (req, res) => {
  try {
    const info = await listarInformacoes();
    res.json(info);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

export const postInformacao = async (req, res) => {
  try {
    const nova = await criarInformacao(req.body);
    res.status(201).json(nova);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
