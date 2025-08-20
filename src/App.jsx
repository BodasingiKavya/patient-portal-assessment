import React, { useEffect, useState } from 'react'
import UploadForm from './components/UploadForm'
import DocumentList from './components/DocumentList'
import { listDocs, deleteDoc } from './api'

export default function App() {
  const [docs, setDocs] = useState([])
  const [error, setError] = useState('')

  const refresh = async () => {
    try {
      const items = await listDocs()
      setDocs(items)
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { refresh() }, [])

  const onDelete = async (id) => {
    try {
      await deleteDoc(id)
      refresh()
    } catch (e) {
      alert(e.message)
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Patient Portal — Documents</h1>
      <UploadForm onUploaded={refresh} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ marginTop: 16 }}>
        <DocumentList docs={docs} onDelete={onDelete} />
      </div>
    </div>
  )
}
