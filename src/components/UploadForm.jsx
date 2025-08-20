import React, { useState } from 'react'
import { uploadPDF } from '../api'

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')

  const onChange = (e) => {
    const f = e.target.files?.[0]
    if (f && !f.name.toLowerCase().endsWith('.pdf')) {
      setStatus('Only PDF files are allowed')
      setFile(null)
      return
    }
    setStatus('')
    setFile(f)
  }

const onSubmit = async (e) => {
  e.preventDefault();
  if (!file) return setStatus('Choose a PDF first');
  try {
    setStatus('Uploading...');
    await uploadPDF(file);
    setStatus('');
    setFile(null);
    e.target.reset();
    alert('Uploaded successfully ✅'); // popup
    onUploaded?.();
  } catch (err) {
    setStatus(err.message);
  }
};
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <input type="file" accept="application/pdf" onChange={onChange} />
      <button type="submit">Upload</button>
      <span aria-live="polite">{status}</span>
    </form>
  )
}
