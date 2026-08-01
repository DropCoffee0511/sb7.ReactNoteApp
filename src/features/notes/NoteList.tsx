import React from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { selectNote } from './notesSlice'

export const NoteList: React.FC = () => {
  const dispatch = useAppDispatch()
  const notes = useAppSelector((state) => state.notes.items)
  const selectedNoteId = useAppSelector((state) => state.notes.selectedNoteId)

  const handleSelectNote = (id: string) => {
    dispatch(selectNote(id))
  }

  const handleNewNote = () => {
    dispatch(selectNote(null))
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateString
    }
  }

  return (
    <aside className="note-list-panel" aria-label="노트 목록">
      <div className="note-list-header">
        <div className="note-list-title-group">
          <h2>노트 목록</h2>
          <span className="note-count-badge">{notes.length}개</span>
        </div>
        <button
          type="button"
          className="new-note-btn"
          onClick={handleNewNote}
          aria-label="새 노트 작성"
        >
          + 새 노트
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">📝</div>
          <p className="empty-title">등록된 노트가 없습니다</p>
          <p className="empty-description">새로운 노트를 생성하여 생각을 기록해 보세요.</p>
        </div>
      ) : (
        <ul className="note-items-list" role="list">
          {notes.map((note) => {
            const isSelected = note.id === selectedNoteId
            return (
              <li key={note.id}>
                <button
                  type="button"
                  className={`note-item ${isSelected ? 'active' : ''}`}
                  onClick={() => handleSelectNote(note.id)}
                  aria-selected={isSelected}
                >
                  <h3 className="note-item-title">{note.title.trim() || '(제목 없음)'}</h3>
                  <p className="note-item-preview">
                    {note.content.trim() || '내용이 없습니다.'}
                  </p>
                  <span className="note-item-date">
                    {formatDate(note.updatedAt || note.createdAt)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </aside>
  )
}

export default NoteList
