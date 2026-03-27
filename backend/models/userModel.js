const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const createUser = async ({ name, email, password, role = 'farmer' }) => {
  const hash = await bcrypt.hash(password, 12);
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at`,
    [name, email, hash, role]
  );
  return rows[0];
};

const findByEmail = async (email) => {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE email = $1', [email]
  );
  return rows[0];
};

const findById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1', [id]
  );
  return rows[0];
};

module.exports = { createUser, findByEmail, findById };
