import type { Note } from '../features/notes/types'

const NOTES_STORAGE_KEY = 'react_note_app_notes'

export const loadNotesFromStorage = (): Note[] => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }
  try {
    const serializedData = localStorage.getItem(NOTES_STORAGE_KEY)
    if (!serializedData) {
      return []
    }
    const parsedData = JSON.parse(serializedData)
    if (Array.isArray(parsedData)) {
      return parsedData as Note[]
    }
    return []
  } catch (error) {
    console.error('Failed to load notes from localStorage:', error)
    return []
  }
}

export const saveNotesToStorage = (notes: Note[]): void => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }
  try {
    const serializedData = JSON.stringify(notes)
    localStorage.setItem(NOTES_STORAGE_KEY, serializedData)
  } catch (error) {
    console.error('Failed to save notes to localStorage:', error)
  }
}
