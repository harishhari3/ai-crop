-- =============================================================
--  AI-Powered Crop Yield Prediction & Optimization
--  PostgreSQL Database Schema
--  Generated: 2026-03-27
-- =============================================================

-- ============================================================
-- 1. USERS
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(100)  NOT NULL,
    email         VARCHAR(150)  NOT NULL UNIQUE,
    password_hash TEXT          NOT NULL,
    role          VARCHAR(20)   NOT NULL DEFAULT 'farmer'
                      CHECK (role IN ('farmer', 'admin')),
    created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 2. CROPS
-- ============================================================
CREATE TABLE IF NOT EXISTS crops (
    id            SERIAL PRIMARY KEY,
    crop_name     VARCHAR(100)  NOT NULL UNIQUE,
    season        VARCHAR(50),                          -- e.g. Kharif, Rabi, Zaid
    average_yield DECIMAL(10, 2)                        -- kg/hectare
);

-- ============================================================
-- 3. SOIL_DATA
-- ============================================================
CREATE TABLE IF NOT EXISTS soil_data (
    id            SERIAL PRIMARY KEY,
    nitrogen      DECIMAL(8, 2) NOT NULL,               -- kg/ha
    phosphorus    DECIMAL(8, 2) NOT NULL,               -- kg/ha
    potassium     DECIMAL(8, 2) NOT NULL,               -- kg/ha
    ph            DECIMAL(4, 2) NOT NULL                -- 0-14 scale
                      CHECK (ph >= 0 AND ph <= 14),
    moisture      DECIMAL(5, 2) NOT NULL                -- percentage
                      CHECK (moisture >= 0 AND moisture <= 100)
);

-- ============================================================
-- 4. WEATHER_DATA
-- ============================================================
CREATE TABLE IF NOT EXISTS weather_data (
    id            SERIAL PRIMARY KEY,
    rainfall      DECIMAL(8, 2) NOT NULL,               -- mm
    temperature   DECIMAL(5, 2) NOT NULL,               -- degrees Celsius
    humidity      DECIMAL(5, 2) NOT NULL                -- percentage
                      CHECK (humidity >= 0 AND humidity <= 100)
);

-- ============================================================
-- 5. PREDICTIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS predictions (
    id              SERIAL PRIMARY KEY,
    user_id         INT           NOT NULL
                        REFERENCES users(id) ON DELETE CASCADE,
    crop_id         INT           NOT NULL
                        REFERENCES crops(id) ON DELETE RESTRICT,
    soil_id         INT           NOT NULL
                        REFERENCES soil_data(id) ON DELETE RESTRICT,
    weather_id      INT           NOT NULL
                        REFERENCES weather_data(id) ON DELETE RESTRICT,
    area            DECIMAL(10, 2) NOT NULL,            -- hectares
    predicted_yield DECIMAL(10, 2),                    -- kg/hectare (ML model output)
    recommendation  TEXT,                              -- AI-generated crop advice
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 6. FERTILIZERS
-- ============================================================
CREATE TABLE IF NOT EXISTS fertilizers (
    id                 SERIAL PRIMARY KEY,
    fertilizer_name    VARCHAR(100)   NOT NULL,
    crop_id            INT            NOT NULL
                           REFERENCES crops(id) ON DELETE CASCADE,
    recommended_amount DECIMAL(8, 2)  NOT NULL          -- kg/hectare
);

-- ============================================================
-- 7. HISTORY
-- ============================================================
CREATE TABLE IF NOT EXISTS history (
    id            SERIAL PRIMARY KEY,
    user_id       INT  NOT NULL
                      REFERENCES users(id) ON DELETE CASCADE,
    prediction_id INT  NOT NULL
                      REFERENCES predictions(id) ON DELETE CASCADE,
    date          DATE NOT NULL DEFAULT CURRENT_DATE
);

-- =============================================================
-- INDEXES
-- =============================================================
CREATE INDEX IF NOT EXISTS idx_users_email        ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role         ON users(role);
CREATE INDEX IF NOT EXISTS idx_predictions_user   ON predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_predictions_crop   ON predictions(crop_id);
CREATE INDEX IF NOT EXISTS idx_predictions_date   ON predictions(created_at);
CREATE INDEX IF NOT EXISTS idx_history_user       ON history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_date       ON history(date);
CREATE INDEX IF NOT EXISTS idx_fertilizers_crop   ON fertilizers(crop_id);

-- =============================================================
-- SAMPLE SEED DATA
-- =============================================================

-- Sample crops
INSERT INTO crops (crop_name, season, average_yield) VALUES
    ('Rice',       'Kharif', 2500.00),
    ('Wheat',      'Rabi',   3200.00),
    ('Maize',      'Kharif', 2800.00),
    ('Sugarcane',  'Zaid',   70000.00),
    ('Cotton',     'Kharif', 500.00),
    ('Soybean',    'Kharif', 1200.00),
    ('Potato',     'Rabi',   20000.00),
    ('Tomato',     'Rabi',   25000.00)
ON CONFLICT (crop_name) DO NOTHING;

-- Sample fertilizers
INSERT INTO fertilizers (fertilizer_name, crop_id, recommended_amount) VALUES
    ('Urea',                    1, 120.00),
    ('DAP',                     1,  60.00),
    ('Potassium Chloride',      1,  40.00),
    ('Urea',                    2, 150.00),
    ('Superphosphate',          2,  80.00),
    ('NPK 10-26-26',            3,  80.00),
    ('Ammonium Nitrate',        4, 200.00),
    ('Muriate of Potash',       5,  60.00);

-- Sample admin user (password: admin123 — replace hash in production!)
INSERT INTO users (name, email, password_hash, role) VALUES
    ('Admin User', 'admin@cropyield.ai',
     '$2b$12$placeholderHashReplaceWithRealBcryptHashInProduction', 'admin')
ON CONFLICT (email) DO NOTHING;
