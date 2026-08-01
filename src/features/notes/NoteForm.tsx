import React, { useState } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { addNote } from './notesSlice'

export const NoteForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setErrorMessage('노트 제목을 입력해 주세요.')
      return
    }

    dispatch(addNote({ title: trimmedTitle, content: content.trim() }))
    setTitle('')
    setContent('')
    setErrorMessage('')
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
    if (errorMessage && e.target.value.trim()) {
      setErrorMessage('')
    }
  }

  return (
    <div className="note-form-panel">
      <div className="note-form-header">
        <h2>새 노트 작성</h2>
        <p className="note-form-subtitle">생각과 아이디어를 자유롭게 기록해 보세요.</p>
      </div>

      <form onSubmit={handleSubmit} className="note-form">
        {errorMessage && (
          <div className="form-error-alert" role="alert">
            <span className="error-icon" aria-hidden="true">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="note-title-input" className="form-label">
            제목 <span className="required-star">*</span>
          </label>
          <input
            id="note-title-input"
            type="text"
            className={`form-input ${errorMessage ? 'input-error' : ''}`}
            placeholder="노트 제목을 입력하세요"
            value={title}
            onChange={handleTitleChange}
          />
        </div>

        <div className="form-group flex-grow">
          <label htmlFor="note-content-input" className="form-label">
            내용
          </label>
          <textarea
            id="note-content-input"
            className="form-textarea"
            placeholder="노트 내용을 상세히 적어보세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-note-btn">
            노트 저장
          </button>
        </div>
      </form>
    </div>
  )
}

export default NoteForm
