# Patient Portal — Full Stack (Flask + PostgreSQL + React)

A minimal patient document portal. Patients can **upload**, **list**, **download**, and **delete** PDF documents.

## Tech
- Backend: **Flask**, **SQLAlchemy (create_engine)**, **PostgreSQL**, CORS
- Frontend: **React (Vite)**

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env to point DATABASE_URL to your Postgres
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python -m app
```
The server runs at **http://localhost:5000** with endpoints under `/api`.

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173**.

## API (Examples)
### Upload
```bash
curl -F "file=@/path/to/file.pdf" http://localhost:5000/api/documents/upload
```
### List
```bash
curl http://localhost:5000/api/documents
```
### Download
```bash
curl -OJ http://localhost:5000/api/documents/1
```
### Delete
```bash
curl -X DELETE http://localhost:5000/api/documents/1
```
