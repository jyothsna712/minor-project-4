import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import NoteCard from './NoteCard.jsx'

const categories = ['Personal', 'Study', 'Work']
const emptyForm = { title: '', body: '', category: 'Personal' }

export default function NotesApp() {
  const [notes, setNotes] = useLocalStorage('notes', [])
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value })

  const reset = () => {
    setForm(emptyForm)
    setEditId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    const time = new Date().toLocaleString()
    if (editId) {
      setNotes(notes.map((n) => (n.id === editId ? { ...n, ...form, time } : n)))
    } else {
      setNotes([{ ...form, time, id: Date.now() }, ...notes])
    }
    reset()
  }

  const startEdit = (id) => {
    const { title, body, category } = notes.find((n) => n.id === id)
    setForm({ title, body, category })
    setEditId(id)
  }

  const remove = (id) => {
    setNotes(notes.filter((n) => n.id !== id))
    if (id === editId) reset()
  }

  const query = search.toLowerCase()
  const visible = notes.filter(
    (n) =>
      (category === 'All' || n.category === category) &&
      `${n.title} ${n.body}`.toLowerCase().includes(query),
  )

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Note title" value={form.title} onChange={handleChange} />
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <textarea name="body" rows="3" placeholder="Write your note" value={form.body} onChange={handleChange} />
        <button className="primary">{editId ? 'Save note' : 'Add note'}</button>
      </form>

      <div className="filters">
        <input type="search" placeholder="Search notes" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {['All', ...categories].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="empty">No notes here.</p>
      ) : (
        <div className="grid">
          {visible.map((note) => (
            <NoteCard key={note.id} {...note} onEdit={startEdit} onDelete={remove} />
          ))}
        </div>
      )}
    </section>
  )
}
