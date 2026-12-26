# To-Do App + Notes App

A React project with a task manager and a note-taking app in one place, built as the Week 04 Web Development Minor Project.

**Live demo:** PASTE-YOUR-VERCEL-LINK-HERE

## Project Overview
Switch between **To-Do** and **Notes** using the tabs. Data is saved in the browser's Local Storage, so it stays after a page refresh.

## Features Implemented

### To-Do App
- Add, edit and delete tasks
- Mark tasks as completed, with Completed/Pending status
- Due dates
- Filter by All, Completed or Pending
- Progress bar and pending count

### Notes App
- Create, edit and delete notes
- Card grid layout
- Search by title or content
- Personal, Study and Work categories
- Timestamps showing when a note was last saved

Both apps use a responsive layout and Local Storage.

## Technologies Used
- React.js and Vite
- JavaScript (ES6+)
- CSS
- Google Fonts

## Concepts Demonstrated
- Functional components, JSX and props
- `useState`, `useEffect` and a custom `useLocalStorage` hook
- Conditional rendering and list rendering
- `map()`, `filter()`, `find()`, spread and destructuring

## Project Structure
```
src/
├── components/
│   ├── Header.jsx
│   ├── TodoApp.jsx
│   ├── TaskItem.jsx
│   ├── NotesApp.jsx
│   └── NoteCard.jsx
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Setup Instructions
```bash
git clone https://github.com/jyothsna712/minor-project-4.git
cd minor-project-4
npm install
npm run dev
```
Then open http://localhost:5173

## Author
Jyothsna Karanam
