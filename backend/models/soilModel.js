const pool = require('../config/db');

const insertSoilData = async ({ nitrogen, phosphorus, potassium, ph, moisture }) => {
  const { rows } = await pool.query(
    `INSERT INTO soil_data (nitrogen, phosphorus, potassium, ph, moisture)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [nitrogen, phosphorus, potassium, ph, moisture]
  );
  return rows[0];
};

const getSoilById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM soil_data WHERE id = $1', [id]);
  return rows[0];
};

module.exports = { insertSoilData, getSoilById };
