import React, { useState } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { addNote } from './notesSlice'
import { parseMarkdownToHtml } from '../../utils/markdown'

export const NoteForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit')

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
    setActiveTab('edit')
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
          <div className="form-label-with-tabs">
            <label htmlFor="note-content-input" className="form-label">
              내용 (마크다운 지원)
            </label>
            <div className="tab-buttons">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'edit' ? 'active' : ''}`}
                onClick={() => setActiveTab('edit')}
              >
                ✏️ 작성
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
                onClick={() => setActiveTab('preview')}
              >
                👁️ 미리보기
              </button>
            </div>
          </div>

          {activeTab === 'edit' ? (
            <textarea
              id="note-content-input"
              className="form-textarea"
              placeholder="마크다운 문법(#, **, -, ```)을 사용하여 노트를 작성해 보세요..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          ) : (
            <div className="form-preview-container">
              {content.trim() ? (
                <div
                  className="markdown-rendered-body"
                  dangerouslySetInnerHTML={{
                    __html: parseMarkdownToHtml(content),
                  }}
                />
              ) : (
                <p className="preview-placeholder">작성된 마크다운 내용이 없습니다.</p>
              )}
            </div>
          )}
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
