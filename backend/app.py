import os
from datetime import datetime
from flask import Flask, jsonify, request, send_file, abort
from flask_cors import CORS
from werkzeug.utils import secure_filename
from sqlalchemy import select

from .config import UPLOAD_DIR, MAX_CONTENT_LENGTH_MB, ALLOWED_EXTENSIONS
from .database import engine, SessionLocal
from .models import Base, Document
from .schemas import DocumentOut

# Ensure upload directory exists
os.makedirs(UPLOAD_DIR, exist_ok=True)

app = Flask(__name__)
CORS(app)

# Enforce max content length
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH_MB * 1024 * 1024

# Initialize DB schema (simple startup migration)
with engine.begin() as conn:
    Base.metadata.create_all(bind=conn)

def _is_pdf(filename: str) -> bool:
    return os.path.splitext(filename)[1].lower() in ALLOWED_EXTENSIONS

@app.get('/api/health')
def health():
    return jsonify({"status": "ok", "time": datetime.utcnow().isoformat()})

@app.post('/api/documents/upload')
def upload_document():
    if 'file' not in request.files:
        return jsonify({"error": "No file part in request"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400

    filename = secure_filename(file.filename)
    if not _is_pdf(filename):
        return jsonify({"error": "Only PDF files are allowed"}), 400

    # Save file
    timestamp = datetime.utcnow().strftime('%Y%m%dT%H%M%S%f')
    stored_name = f"{timestamp}__{filename}"
    file_path = os.path.join(UPLOAD_DIR, stored_name)
    file.save(file_path)

    # Stat file for size
    file_size = os.path.getsize(file_path)

    # Insert metadata
    with SessionLocal() as session:
        doc = Document(filename=filename, filepath=file_path, filesize=file_size)
        session.add(doc)
        session.commit()
        session.refresh(doc)
        out = DocumentOut.model_validate(doc).model_dump()

    return jsonify(out), 201

@app.get('/api/documents')
def list_documents():
    with SessionLocal() as session:
        result = session.execute(select(Document).order_by(Document.created_at.desc()))
        docs = [DocumentOut.model_validate(row[0]).model_dump() for row in result]
    return jsonify(docs)

@app.get('/api/documents/<int:doc_id>')
def download_document(doc_id: int):
    with SessionLocal() as session:
        doc = session.get(Document, doc_id)
        if not doc:
            abort(404, description='Document not found')
        if not os.path.exists(doc.filepath):
            abort(410, description='File missing from storage')
        return send_file(doc.filepath, as_attachment=True, download_name=doc.filename, mimetype='application/pdf')

@app.delete('/api/documents/<int:doc_id>')
def delete_document(doc_id: int):
    with SessionLocal() as session:
        doc = session.get(Document, doc_id)
        if not doc:
            abort(404, description='Document not found')
        try:
            if os.path.exists(doc.filepath):
                os.remove(doc.filepath)
        except OSError:
            pass
        session.delete(doc)
        session.commit()
    return jsonify({"status": "deleted", "id": doc_id})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
