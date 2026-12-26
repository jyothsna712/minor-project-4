import { useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import TaskItem from './TaskItem.jsx'

const emptyForm = { text: '', due: '' }
const filters = ['All', 'Completed', 'Pending']

export default function TodoApp() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [form, setForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [filter, setFilter] = useState('All')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = form.text.trim()
    if (!text) return
    if (editId) {
      setTasks(tasks.map((t) => (t.id === editId ? { ...t, ...form, text } : t)))
    } else {
      setTasks([...tasks, { ...form, text, id: Date.now(), done: false }])
    }
    setForm(emptyForm)
    setEditId(null)
  }

  const startEdit = (id) => {
    const { text, due } = tasks.find((t) => t.id === id)
    setForm({ text, due })
    setEditId(id)
  }

  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
    if (id === editId) {
      setForm(emptyForm)
      setEditId(null)
    }
  }

  const visible = tasks.filter((t) => filter === 'All' || t.done === (filter === 'Completed'))
  const pending = tasks.filter((t) => !t.done).length

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <input placeholder="What needs doing?" value={form.text}
          onChange={(e) => setForm({ ...form, text: e.target.value })} />
        <input type="date" aria-label="Due date" value={form.due}
          onChange={(e) => setForm({ ...form, due: e.target.value })} />
        <button className="primary">{editId ? 'Save task' : 'Add task'}</button>
      </form>

      <label className="progress">
        {`${tasks.length - pending} of ${tasks.length} tasks done`}
        <progress value={tasks.length - pending} max={tasks.length || 1} />
      </label>

      <div className="filters">
        {filters.map((f) => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>
        ))}
        <span>{`${pending} pending`}</span>
      </div>

      {visible.length === 0 ? (
        <p className="empty">No tasks here.</p>
      ) : (
        <ul>
          {visible.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggle} onEdit={startEdit} onDelete={remove} />
          ))}
        </ul>
      )}
    </section>
  )
}
