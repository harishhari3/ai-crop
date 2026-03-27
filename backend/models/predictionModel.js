const pool = require('../config/db');

const insertPrediction = async ({ user_id, crop_id, soil_id, weather_id, area, predicted_yield, recommendation }) => {
  const { rows } = await pool.query(
    `INSERT INTO predictions (user_id, crop_id, soil_id, weather_id, area, predicted_yield, recommendation)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
    [user_id, crop_id, soil_id, weather_id, area, predicted_yield, recommendation]
  );
  return rows[0];
};

const getPredictionsByUser = async (user_id) => {
  const { rows } = await pool.query(
    `SELECT p.*, c.crop_name, c.season,
            s.nitrogen, s.phosphorus, s.potassium, s.ph, s.moisture,
            w.rainfall, w.temperature, w.humidity
     FROM predictions p
     JOIN crops c       ON p.crop_id   = c.id
     JOIN soil_data s   ON p.soil_id   = s.id
     JOIN weather_data w ON p.weather_id = w.id
     WHERE p.user_id = $1
     ORDER BY p.created_at DESC`,
    [user_id]
  );
  return rows;
};

const getPredictionById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, c.crop_name, s.nitrogen, s.ph, w.rainfall
     FROM predictions p
     JOIN crops c ON p.crop_id = c.id
     JOIN soil_data s ON p.soil_id = s.id
     JOIN weather_data w ON p.weather_id = w.id
     WHERE p.id = $1`,
    [id]
  );
  return rows[0];
};

module.exports = { insertPrediction, getPredictionsByUser, getPredictionById };
