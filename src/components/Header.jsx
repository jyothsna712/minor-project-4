const tabs = [
  { id: 'todo', label: 'To-Do' },
  { id: 'notes', label: 'Notes' },
]

export default function Header({ tab, onChange }) {
  return (
    <header>
      <h1>My Desk</h1>
      <nav>
        {tabs.map(({ id, label }) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => onChange(id)}>
            {label}
          </button>
        ))}
      </nav>
    </header>
  )
}
