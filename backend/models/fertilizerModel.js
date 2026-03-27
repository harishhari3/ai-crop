const pool = require('../config/db');

const getFertilizersByCrop = async (crop_id) => {
  const { rows } = await pool.query(
    `SELECT f.*, c.crop_name
     FROM fertilizers f
     JOIN crops c ON f.crop_id = c.id
     WHERE f.crop_id = $1`,
    [crop_id]
  );
  return rows;
};

const getAllFertilizers = async () => {
  const { rows } = await pool.query(
    `SELECT f.*, c.crop_name FROM fertilizers f JOIN crops c ON f.crop_id = c.id ORDER BY c.crop_name`
  );
  return rows;
};

module.exports = { getFertilizersByCrop, getAllFertilizers };
