import React from 'react';
import { downloadUrl } from '../api';
import { FaDownload, FaTrash } from 'react-icons/fa'; // Import icons

export default function DocumentList({ docs, onDelete }) {
  if (!docs?.length) return <p>No documents yet.</p>;

  return (
    <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Filename</th>
          <th>Size (KB)</th>
          <th>Uploaded (UTC)</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {docs.map(d => (
          <tr key={d.id}>
            <td>{d.id}</td>
            <td>{d.filename}</td>
            <td>{Math.ceil(d.filesize / 1024)}</td>
            <td>{new Date(d.created_at).toLocaleString()}</td>
            <td style={{ display: 'flex', gap: '10px' }}>
              <a
                href={downloadUrl(d.id)}
                style={{ color: 'blue', cursor: 'pointer' }}
                title="Download"
              >
                <FaDownload size={18} />
              </a>
              <FaTrash
                size={18}
                style={{ color: 'red', cursor: 'pointer' }}
                onClick={() => onDelete(d.id)  && alert('Do you Want to Delete this?')}
                title="Delete"
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
