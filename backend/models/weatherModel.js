const pool = require('../config/db');

const insertWeatherData = async ({ rainfall, temperature, humidity }) => {
  const { rows } = await pool.query(
    `INSERT INTO weather_data (rainfall, temperature, humidity)
     VALUES ($1, $2, $3) RETURNING *`,
    [rainfall, temperature, humidity]
  );
  return rows[0];
};

const getWeatherById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM weather_data WHERE id = $1', [id]);
  return rows[0];
};

module.exports = { insertWeatherData, getWeatherById };
