const { createPool } = require('./db');

async function crearTabla() {
  const pool = await createPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await pool.end();
}

async function crearUsuario(nombre, email) {
  const pool = await createPool();
  const [result] = await pool.query('INSERT INTO usuarios (nombre, email) VALUES (?, ?)', [nombre, email]);
  await pool.end();
  return result.insertId;
}

async function listarUsuarios() {
  const pool = await createPool();
  const [rows] = await pool.query('SELECT * FROM usuarios');
  await pool.end();
  return rows;
}

async function actualizarUsuario(id, nombre, email) {
  const pool = await createPool();
  const [result] = await pool.query('UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?', [nombre, email, id]);
  await pool.end();
  return result.affectedRows;
}

async function eliminarUsuario(id) {
  const pool = await createPool();
  const [result] = await pool.query('DELETE FROM usuarios WHERE id = ?', [id]);
  await pool.end();
  return result.affectedRows;
}

module.exports = {
  crearTabla,
  crearUsuario,
  listarUsuarios,
  actualizarUsuario,
  eliminarUsuario
};
