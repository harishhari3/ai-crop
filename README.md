# 🌾 AI Crop Yield Prediction — Database Project

## Project Structure

```
digital/
├── schema.sql       ← All CREATE TABLE, indexes & seed data
├── setup_db.py      ← Python script to run schema against PostgreSQL
├── .env.example     ← Environment variable template
└── README.md        ← This file
```

## Quick Start

### 1. Install dependencies
```bash
pip install psycopg2-binary python-dotenv
```

### 2. Create the database in PostgreSQL
```sql
CREATE DATABASE crop_yield_db;
```

### 3. Configure environment
```bash
copy .env.example .env
# Edit .env with your DB credentials
```

### 4. Run the setup script
```bash
python setup_db.py
```

---

## Tables Created

| Table | Description |
|---|---|
| `users` | Farmer & admin accounts |
| `crops` | Crop catalog (name, season, avg yield) |
| `soil_data` | NPK, pH, moisture readings |
| `weather_data` | Rainfall, temperature, humidity |
| `predictions` | AI prediction results linking all inputs |
| `fertilizers` | Fertilizer recommendations per crop |
| `history` | Audit log of user prediction activity |

---

## Relationships

- `users` → `predictions` (1 user : many predictions)
- `users` → `history` (1 user : many history records)
- `crops` → `predictions` (1 crop : many predictions)
- `crops` → `fertilizers` (1 crop : many fertilizer recommendations)
- `soil_data` → `predictions` (1 soil record : many predictions)
- `weather_data` → `predictions` (1 weather record : many predictions)
- `predictions` → `history` (1 prediction : 1 history entry)

---

## Notes

- Passwords are stored as **bcrypt hashes** (`password_hash` column) — never plain text.
- `role` is constrained to `'farmer'` or `'admin'` at the database level.
- Soil `ph` is constrained to `0–14`; `moisture` and `humidity` to `0–100`.
- Deleting a **user** cascades to their predictions and history.
- Deleting a **crop/soil/weather** record is restricted if referenced by predictions.
