const pool = require("../config/db");


async function criarUsuario(usuario) {
  const {nome, email, senha} = usuario;
  const query = 'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)';
  const resultado =await pool.query(query, [nome, email, senha]);

  return resultado.rows[0];
}

async function obterUsuarioPorEmail(email) {
  const query = 'SELECT * FROM usuarios WHERE email = $1';
  const result = await pool.query(query, [email]);
  return result.rows[0];
}

async function atualizarNumeroSelo(email){
    const query = 'UPDATE usuarios SET numero_selo = numero_selo + 1 WHERE email = $1';
    await pool.query(query, [email]);
}

module.exports = { criarUsuario, obterUsuarioPorEmail, atualizarNumeroSelo };