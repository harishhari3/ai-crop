const pool = require('../config/db');

const getAllCrops = async () => {
  const { rows } = await pool.query('SELECT * FROM crops ORDER BY crop_name');
  return rows;
};

const getCropById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM crops WHERE id = $1', [id]);
  return rows[0];
};

const getCropByName = async (name) => {
  const { rows } = await pool.query(
    'SELECT * FROM crops WHERE LOWER(crop_name) = LOWER($1)', [name]
  );
  return rows[0];
};

module.exports = { getAllCrops, getCropById, getCropByName };
