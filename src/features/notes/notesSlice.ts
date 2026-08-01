import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Note, CreateNotePayload, UpdateNotePayload } from './types'
import { loadNotesFromStorage, saveNotesToStorage } from '../../utils/localStorage'

export interface NotesState {
  items: Note[]
  selectedNoteId: string | null
}

const initialState: NotesState = {
  items: loadNotesFromStorage(),
  selectedNoteId: null,
}

export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<CreateNotePayload>) => {
      const now = new Date().toISOString()
      const newNote: Note = {
        id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        title: action.payload.title,
        content: action.payload.content,
        createdAt: now,
        updatedAt: now,
      }
      state.items.unshift(newNote)
      state.selectedNoteId = newNote.id
      saveNotesToStorage(state.items)
    },
    selectNote: (state, action: PayloadAction<string | null>) => {
      state.selectedNoteId = action.payload
    },
    updateNote: (state, action: PayloadAction<UpdateNotePayload>) => {
      const targetNote = state.items.find((note) => note.id === action.payload.id)
      if (targetNote) {
        targetNote.title = action.payload.title
        targetNote.content = action.payload.content
        targetNote.updatedAt = new Date().toISOString()
        saveNotesToStorage(state.items)
      }
    },
    deleteNote: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((note) => note.id !== action.payload)
      if (state.selectedNoteId === action.payload) {
        state.selectedNoteId = null
      }
      saveNotesToStorage(state.items)
    },
  },
})

export const { addNote, selectNote, updateNote, deleteNote } = notesSlice.actions
export default notesSlice.reducer
