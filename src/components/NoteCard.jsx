export default function NoteCard({ id, title, body, category, time, onEdit, onDelete }) {
  return (
    <article className={`card note ${category.toLowerCase()}`}>
      <h2>{title}</h2>
      <p>{body}</p>
      <small>{category}, {time}</small>
      <div>
        <button onClick={() => onEdit(id)}>Edit</button>
        <button onClick={() => onDelete(id)}>Delete</button>
      </div>
    </article>
  )
}
