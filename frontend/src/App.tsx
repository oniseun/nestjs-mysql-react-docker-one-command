import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Note = {
  id: string
  title: string
  body: string | null
  createdAt: string
}

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function loadNotes() {
    try {
      const res = await fetch(`${API_URL}/notes`)
      if (!res.ok) throw new Error(`Request failed with ${res.status}`)
      setNotes(await res.json())
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reach the API')
    }
  }

  useEffect(() => {
    loadNotes()
  }, [])

  async function addNote(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return
    await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    setTitle('')
    await loadNotes()
  }

  return (
    <main>
      <h1>Notes</h1>
      <form onSubmit={addNote}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Write a note title"
        />
        <button type="submit">Add note</button>
      </form>
      {error && <p role="alert">API error: {error}</p>}
      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.title}</li>
        ))}
      </ul>
    </main>
  )
}

export default App
