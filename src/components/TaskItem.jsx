export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const { id, text, due, done } = task

  return (
    <li className={done ? 'card done' : 'card'}>
      <input type="checkbox" checked={done} onChange={() => onToggle(id)} aria-label={`Complete ${text}`} />
      <div className="grow">
        <p>{text}</p>
        <small>{done ? 'Completed' : 'Pending'}{due && `, due ${due}`}</small>
      </div>
      <button onClick={() => onEdit(id)}>Edit</button>
      <button onClick={() => onDelete(id)}>Delete</button>
    </li>
  )
}
