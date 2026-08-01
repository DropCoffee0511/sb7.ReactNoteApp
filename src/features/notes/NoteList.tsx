import React, { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { selectNote } from './notesSlice'

export const NoteList: React.FC = () => {
  const dispatch = useAppDispatch()
  const notes = useAppSelector((state) => state.notes.items)
  const selectedNoteId = useAppSelector((state) => state.notes.selectedNoteId)

  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'latest' | 'oldest' | 'title'>('latest')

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

  const filteredNotes = notes.filter((note) => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    )
  })

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === 'oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    }
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title, 'ko-KR')
    }
    return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime()
  })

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

      {notes.length > 0 && (
        <div className="note-filter-controls">
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              placeholder="제목 또는 내용 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="노트 검색"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
              >
                ✕
              </button>
            )}
          </div>

          <div className="sort-select-wrapper">
            <label htmlFor="sort-select" className="sort-label">정렬:</label>
            <select
              id="sort-select"
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'latest' | 'oldest' | 'title')}
            >
              <option value="latest">최신순</option>
              <option value="oldest">오래된순</option>
              <option value="title">제목순</option>
            </select>
          </div>
        </div>
      )}

      {notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">📝</div>
          <p className="empty-title">등록된 노트가 없습니다</p>
          <p className="empty-description">새로운 노트를 생성하여 생각을 기록해 보세요.</p>
        </div>
      ) : sortedNotes.length === 0 ? (
        <div className="empty-state search-empty">
          <div className="empty-icon" aria-hidden="true">🔍</div>
          <p className="empty-title">검색 결과가 없습니다</p>
          <p className="empty-description">다른 검색어로 다시 시도해 보세요.</p>
        </div>
      ) : (
        <ul className="note-items-list" role="list">
          {sortedNotes.map((note) => {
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
