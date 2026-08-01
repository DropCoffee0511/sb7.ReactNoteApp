import React, { useState, useEffect } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { updateNote, deleteNote } from './notesSlice'
import type { Note } from './types'
import { parseMarkdownToHtml } from '../../utils/markdown'

interface NoteDetailProps {
  note: Note
}

export const NoteDetail: React.FC<NoteDetailProps> = ({ note }) => {
  const dispatch = useAppDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
    setIsEditing(false)
    setShowDeleteConfirm(false)
    setErrorMessage('')
  }, [note])

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setErrorMessage('노트 제목을 입력해 주세요.')
      return
    }

    dispatch(
      updateNote({
        id: note.id,
        title: trimmedTitle,
        content: content.trim(),
      }),
    )
    setIsEditing(false)
    setErrorMessage('')
  }

  const handleDelete = () => {
    dispatch(deleteNote(note.id))
    setShowDeleteConfirm(false)
  }

  const handleCancelEdit = () => {
    setTitle(note.title)
    setContent(note.content)
    setIsEditing(false)
    setErrorMessage('')
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateString
    }
  }

  return (
    <div className="note-detail-panel">
      {isEditing ? (
        <form onSubmit={handleSave} className="note-edit-form">
          <div className="note-detail-header">
            <h2>노트 수정</h2>
            <div className="action-buttons">
              <button type="button" className="cancel-btn" onClick={handleCancelEdit}>
                취소
              </button>
              <button type="submit" className="save-btn">
                저장
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="form-error-alert" role="alert">
              <span className="error-icon" aria-hidden="true">⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="edit-note-title" className="form-label">
              제목 <span className="required-star">*</span>
            </label>
            <input
              id="edit-note-title"
              type="text"
              className={`form-input ${errorMessage ? 'input-error' : ''}`}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (errorMessage && e.target.value.trim()) setErrorMessage('')
              }}
              placeholder="노트 제목을 입력하세요"
            />
          </div>

          <div className="form-group flex-grow">
            <label htmlFor="edit-note-content" className="form-label">
              내용 (마크다운 지원)
            </label>
            <textarea
              id="edit-note-content"
              className="form-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="마크다운 문법(#, **, -, ```)을 사용하여 노트를 작성하세요..."
            />
          </div>
        </form>
      ) : (
        <div className="note-detail-view">
          <div className="note-detail-header">
            <div className="title-area">
              <h2>{note.title.trim() || '(제목 없음)'}</h2>
              <div className="date-meta">
                <span>생성: {formatDate(note.createdAt)}</span>
                {note.updatedAt !== note.createdAt && (
                  <span> · 수정됨: {formatDate(note.updatedAt)}</span>
                )}
              </div>
            </div>
            <div className="action-buttons">
              {showDeleteConfirm ? (
                <div className="delete-confirm-group">
                  <span className="confirm-label-text">삭제할까요?</span>
                  <button
                    type="button"
                    className="delete-confirm-btn"
                    onClick={handleDelete}
                  >
                    삭제
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    취소
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    삭제
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="note-detail-content">
            {note.content.trim() ? (
              <div
                className="markdown-rendered-body"
                dangerouslySetInnerHTML={{
                  __html: parseMarkdownToHtml(note.content),
                }}
              />
            ) : (
              <p className="content-text">내용이 없습니다.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default NoteDetail
