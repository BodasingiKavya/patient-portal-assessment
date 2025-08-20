// Tiny API wrapper (relies on Vite proxy for /api)
export async function uploadPDF(file) {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch('/api/documents/upload', {
    method: 'POST',
    body: form
  });
  if (!res.ok) throw new Error((await res.json()).error || 'Upload failed');
  return res.json();
}

export async function listDocs() {
  const res = await fetch('/api/documents');
  if (!res.ok) throw new Error('Failed to fetch documents');
  return res.json();
}

export function downloadUrl(id) {
  return `/api/documents/${id}`; // browser downloads directly
}

export async function deleteDoc(id) {
  const res = await fetch(`/api/documents/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
