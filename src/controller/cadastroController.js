import { listarCadastros, criarCadastro } from "../repository/cadastroRepository.js";

export const getCadastros = async (req, res) => {
  try {
    const cadastros = await listarCadastros();
    res.json(cadastros);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

export const postCadastro = async (req, res) => {
  try {
    const novo = await criarCadastro(req.body);
    res.status(201).json(novo);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
