import { create } from 'zustand'
import { createFounder } from '../logic/character'
import { advanceYear, selectSuccessor } from '../logic/aging'
import { pickEvent, applyEventChoice } from '../logic/events'

const SAVE_KEY = 'ancestors_crown_save'
const PERSIST_KEYS = ['phase', 'year', 'dynasty', 'characters', 'history', 'dynastySurname']

const INITIAL_DYNASTY = {
  name:        '',
  wealth:      100,
  prestige:    10,
  reputation:  'unknown',
  estateLevel: 1,
  generation:  1,
}

const INITIAL_STATE = {
  phase:             'setup',
  year:              1,
  dynasty:           { ...INITIAL_DYNASTY },
  characters:        [],
  history:           [],
  currentEvent:      null,
  pendingSuccession: false,
  dynastySurname:    '',
}

function save(state) {
  try {
    const slice = Object.fromEntries(PERSIST_KEYS.map(k => [k, state[k]]))
    localStorage.setItem(SAVE_KEY, JSON.stringify(slice))
  } catch (e) {
    console.warn('Save failed:', e)
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function hasSaveData() {
  return !!localStorage.getItem(SAVE_KEY)
}

export const useGameStore = create((set, get) => ({
  ...INITIAL_STATE,

  startGame(dynastyName) {
    const parts   = dynastyName.trim().split(' ')
    const surname = parts[parts.length - 1]
    const founder = createFounder(surname)
    const next = {
      phase:             'playing',
      year:              1,
      dynastySurname:    surname,
      dynasty:           { ...INITIAL_DYNASTY, name: dynastyName },
      characters:        [founder],
      history:           [{ year: 1, text: `House ${surname} was founded by ${founder.name}.` }],
      currentEvent:      null,
      pendingSuccession: false,
    }
    set(next)
    save({ ...get(), ...next })
  },

  advanceTurn() {
    const state = get()
    if (state.phase !== 'playing') return

    const result = advanceYear(state)
    const { characters, year, yearEvents, pendingDeaths } = result

    const newHistory = [
      ...state.history,
      ...yearEvents.map(text => ({ year, text })),
    ]

    const head     = characters.find(c => c.isHead)
    const headDied = pendingDeaths.includes(head?.id)
    const alive    = characters.filter(c => c.alive)

    if (!alive.length) {
      const next = { characters, year, history: newHistory, phase: 'gameover' }
      set(next); save({ ...state, ...next }); return
    }

    if (headDied) {
      const next = { characters, year, history: newHistory, dynasty: state.dynasty, phase: 'succession' }
      set(next); save({ ...state, ...next }); return
    }

    const event = pickEvent({ ...state, characters, year, dynasty: state.dynasty })
    const next = {
      characters,
      year,
      history:      newHistory,
      dynasty:      state.dynasty,
      currentEvent: event,
      phase:        event ? 'event' : 'playing',
    }
    set(next)
    save({ ...state, ...next })
  },

  resolveEvent(choiceIndex) {
    const state = get()
    const next  = applyEventChoice(state, state.currentEvent, choiceIndex)

    const choiceText = state.currentEvent.choices[choiceIndex].label
    const newHistory = [
      ...next.history ?? state.history,
      { year: state.year, text: `[Event] ${state.currentEvent.title}: "${choiceText}"` },
    ]

    const merged = { ...next, history: newHistory, currentEvent: null, phase: 'playing' }
    set(merged)
    save({ ...state, ...merged })
  },

  succeedTo(charId) {
    const state      = get()
    const resolvedId = charId ?? selectSuccessor(state.characters)
    if (!resolvedId) {
      const next = { phase: 'gameover' }
      set(next); save({ ...state, ...next }); return
    }

    const characters = state.characters.map(c => ({ ...c, isHead: c.id === resolvedId }))
    const newHead    = characters.find(c => c.id === resolvedId)
    const generation = state.dynasty.generation + 1
    const newHistory = [
      ...state.history,
      { year: state.year, text: `${newHead.name} became head of House ${state.dynastySurname}. Generation ${generation} begins.` },
    ]

    const next = { characters, dynasty: { ...state.dynasty, generation }, history: newHistory, phase: 'playing' }
    set(next)
    save({ ...state, ...next })
  },

  loadGame() {
    const saved = loadFromStorage()
    if (!saved) return false
    set({ ...INITIAL_STATE, ...saved, currentEvent: null })
    return true
  },

  deleteSave() {
    localStorage.removeItem(SAVE_KEY)
  },

  resetGame() {
    localStorage.removeItem(SAVE_KEY)
    set({ ...INITIAL_STATE })
  },
}))
