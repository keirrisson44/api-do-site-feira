import db from "./connection.js";

export const listarCadastros = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM cadastro", (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

export const criarCadastro = (dados) => {
  const { nome, email, telefone, cpf, escolaridade } = dados;
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO cadastro (nome, email, telefone, cpf, escolaridade) VALUES (?, ?, ?, ?, ?)",
      [nome, email, telefone, cpf, escolaridade],
      (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, ...dados });
      }
    );
  });
};
