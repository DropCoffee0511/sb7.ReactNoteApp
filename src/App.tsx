import { useAppSelector } from './app/hooks'
import NoteList from './features/notes/NoteList'
import NoteForm from './features/notes/NoteForm'
import NoteDetail from './features/notes/NoteDetail'

function App() {
  const selectedNoteId = useAppSelector((state) => state.notes.selectedNoteId)
  const selectedNote = useAppSelector((state) =>
    state.notes.items.find((note) => note.id === selectedNoteId),
  )

  return (
    <main className="app-shell">
      <div className="app-wrapper">
        <header className="app-header">
          <p className="eyebrow">Assignment 07</p>
          <h1 className="app-title">React 노트 앱</h1>
        </header>

        <div className="app-container">
          <NoteList />
          <section className="main-content-section">
            {selectedNote ? (
              <NoteDetail note={selectedNote} />
            ) : (
              <NoteForm />
            )}
          </section>
        </div>
      </div>
    </main>
  )
}

export default App
