"""
setup_db.py
-----------
Run this script to create all tables and seed initial data
into your PostgreSQL database.

Usage:
    pip install psycopg2-binary python-dotenv
    python setup_db.py
"""

import os
import psycopg2
from dotenv import load_dotenv

load_dotenv()

DB_CONFIG = {
    "host":     os.getenv("DB_HOST", "localhost"),
    "port":     os.getenv("DB_PORT", "5432"),
    "dbname":   os.getenv("DB_NAME", "crop_yield_db"),
    "user":     os.getenv("DB_USER", "postgres"),
    "password": os.getenv("DB_PASSWORD", ""),
}

SCHEMA_FILE = os.path.join(os.path.dirname(__file__), "schema.sql")


def run_schema():
    print(f"Connecting to PostgreSQL at {DB_CONFIG['host']}:{DB_CONFIG['port']}...")
    try:
        conn = psycopg2.connect(**DB_CONFIG)
        conn.autocommit = True
        cursor = conn.cursor()

        with open(SCHEMA_FILE, "r", encoding="utf-8") as f:
            sql = f.read()

        cursor.execute(sql)
        print("✅ Schema created successfully!")
        print("✅ Seed data inserted successfully!")

        # Verify tables
        cursor.execute("""
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            ORDER BY table_name;
        """)
        tables = cursor.fetchall()
        print("\n📋 Tables in database:")
        for t in tables:
            print(f"   - {t[0]}")

        cursor.close()
        conn.close()
        print("\n🎉 Database setup complete!")

    except psycopg2.OperationalError as e:
        print(f"❌ Connection failed: {e}")
        print("👉 Check your .env file and make sure PostgreSQL is running.")
    except Exception as e:
        print(f"❌ Error: {e}")


if __name__ == "__main__":
    run_schema()
