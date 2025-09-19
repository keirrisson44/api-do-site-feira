import db from "./connection.js";

export const listarInformacoes = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT i.*, c.nome, c.email 
       FROM informacoes i
       JOIN cadastro c ON i.id_cadastro = c.id_cadastro`,
      (err, results) => {
        if (err) reject(err);
        else resolve(results);
      }
    );
  });
};

export const criarInformacao = (dados) => {
  const { id_cadastro, curso, hr_chegada, conheceu, foi_aluno } = dados;
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO informacoes (id_cadastro, curso, hr_chegada, conheceu, foi_aluno) VALUES (?, ?, ?, ?, ?)",
      [id_cadastro, curso, hr_chegada, conheceu, foi_aluno],
      (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, ...dados });
      }
    );
  });
};
