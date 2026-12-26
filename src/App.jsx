import { useState } from 'react'
import Header from './components/Header.jsx'
import TodoApp from './components/TodoApp.jsx'
import NotesApp from './components/NotesApp.jsx'
import './App.css'

export default function App() {
  const [tab, setTab] = useState('todo')

  return (
    <main className="app">
      <Header tab={tab} onChange={setTab} />
      {tab === 'todo' ? <TodoApp /> : <NotesApp />}
    </main>
  )
}
