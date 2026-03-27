const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes        = require('./routes/authRoutes');
const cropRoutes        = require('./routes/cropRoutes');
const soilRoutes        = require('./routes/soilRoutes');
const weatherRoutes     = require('./routes/weatherRoutes');
const predictionRoutes  = require('./routes/predictionRoutes');
const fertilizerRoutes  = require('./routes/fertilizerRoutes');
const historyRoutes     = require('./routes/historyRoutes');
const plantScanRoutes   = require('./routes/plantScanRoutes');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────
app.use('/api/auth',        authRoutes);
app.use('/api/crops',       cropRoutes);
app.use('/api/soil',        soilRoutes);
app.use('/api/weather',     weatherRoutes);
app.use('/api/predictions', predictionRoutes);
app.use('/api/fertilizers', fertilizerRoutes);
app.use('/api/history',     historyRoutes);
app.use('/api/plant-scan',  plantScanRoutes);

// ── Root & Health check ───────────────────────────────────────
app.get('/', (req, res) =>
  res.json({
    success: true,
    message: '🌾 Crop Yield Prediction API',
    version: '1.0.0',
    endpoints: {
      health:      'GET  /api/health',
      register:    'POST /api/auth/register',
      login:       'POST /api/auth/login',
      crops:       'GET  /api/crops',
      soil:        'POST /api/soil',
      weather:     'POST /api/weather',
      predictions: 'POST /api/predictions',
      fertilizers: 'GET  /api/fertilizers',
      history:     'GET  /api/history',
    }
  })
);

app.get('/api/health', (req, res) =>
  res.json({ success: true, message: 'Crop Yield API is running 🌾' })
);

// ── Error handler (must be last) ──────────────────────────────
app.use(errorHandler);

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
