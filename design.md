# Design Document

## Tech Stack
- **Frontend**: React (Vite).
- **Backend**: Flask.
- **Database**: PostgreSQL via SQLAlchemy **`create_engine`** (psycopg2).

## Scaling Notes
- Serve with gunicorn behind Nginx.
- Store files in S3 (or similar) and keep metadata in Postgres.
- Add Alembic migrations; index by created_at; tune connection pool.
