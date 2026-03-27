const pool = require('../config/db');

const insertHistory = async ({ user_id, prediction_id }) => {
  const { rows } = await pool.query(
    `INSERT INTO history (user_id, prediction_id) VALUES ($1, $2) RETURNING *`,
    [user_id, prediction_id]
  );
  return rows[0];
};

const getHistoryByUser = async (user_id) => {
  const { rows } = await pool.query(
    `SELECT h.id, h.date,
            p.area, p.predicted_yield, p.recommendation, p.created_at,
            c.crop_name, c.season
     FROM history h
     JOIN predictions p ON h.prediction_id = p.id
     JOIN crops c       ON p.crop_id = c.id
     WHERE h.user_id = $1
     ORDER BY h.date DESC`,
    [user_id]
  );
  return rows;
};

module.exports = { insertHistory, getHistoryByUser };
