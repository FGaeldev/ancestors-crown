import { create } from 'zustand'
import { createFounder } from '../logic/character'
import { advanceYear, selectSuccessor } from '../logic/aging'
import { pickEvent, applyEventChoice } from '../logic/events'

const INITIAL_DYNASTY = {
  name:       '',
  wealth:     100,
  prestige:   10,
  reputation: 'unknown',
  estateLevel:1,
  generation: 1,
}

export const useGameStore = create((set, get) => ({
  // --- State ---
  phase:      'setup',      // setup | playing | event | succession | gameover
  year:       1,
  dynasty:    { ...INITIAL_DYNASTY },
  characters: [],
  history:    [],           // { year, text }[]
  currentEvent: null,
  pendingSuccession: false,
  dynastySurname: '',

  // --- Actions ---
  startGame(dynastyName) {
    const parts   = dynastyName.trim().split(' ')
    const surname = parts[parts.length - 1]
    const founder = createFounder(surname)
    set({
      phase:          'playing',
      year:           1,
      dynastySurname: surname,
      dynasty:        { ...INITIAL_DYNASTY, name: dynastyName },
      characters:     [founder],
      history:        [{ year: 1, text: `House ${surname} was founded by ${founder.name}.` }],
      currentEvent:   null,
      pendingSuccession: false,
    })
  },

  advanceTurn() {
    const state = get()
    if (state.phase !== 'playing') return

    // Advance year
    const result = advanceYear(state)
    const { characters, year, yearEvents, pendingDeaths } = result

    // Add to history
    const newHistory = [
      ...state.history,
      ...yearEvents.map(text => ({ year, text })),
    ]

    // Check if head died
    const head = characters.find(c => c.isHead)
    const headDied = pendingDeaths.includes(head?.id)

    // Check extinction
    const alive = characters.filter(c => c.alive)
    if (!alive.length) {
      set({ characters, year, history: newHistory, phase: 'gameover' })
      return
    }

    // Head died → succession
    if (headDied) {
      set({ characters, year, history: newHistory, dynasty: state.dynasty, phase: 'succession' })
      return
    }

    // Pick event every turn
    const nextState = { ...state, characters, year, dynasty: state.dynasty }
    const event = pickEvent(nextState)

    set({
      characters,
      year,
      history:      newHistory,
      dynasty:      state.dynasty,
      currentEvent: event,
      phase:        event ? 'event' : 'playing',
    })
  },

  resolveEvent(choiceIndex) {
    const state = get()
    const next  = applyEventChoice(state, state.currentEvent, choiceIndex)

    // Log choice
    const choiceText = state.currentEvent.choices[choiceIndex].label
    const newHistory = [
      ...next.history ?? state.history,
      { year: state.year, text: `[Event] ${state.currentEvent.title}: "${choiceText}"` },
    ]

    set({
      ...next,
      history:      newHistory,
      currentEvent: null,
      phase:        'playing',
    })
  },

  succeedTo(charId) {
    const state = get()
    const resolvedId = charId ?? selectSuccessor(state.characters)
    if (!resolvedId) {
      set({ phase: 'gameover' })
      return
    }

    const characters = state.characters.map(c => ({
      ...c,
      isHead: c.id === resolvedId,
    }))

    const newHead    = characters.find(c => c.id === resolvedId)
    const generation = state.dynasty.generation + 1
    const newHistory = [
      ...state.history,
      { year: state.year, text: `${newHead.name} became head of House ${state.dynastySurname}. Generation ${generation} begins.` },
    ]

    set({
      characters,
      dynasty:  { ...state.dynasty, generation },
      history:  newHistory,
      phase:    'playing',
    })
  },

  resetGame() {
    set({
      phase:      'setup',
      year:       1,
      dynasty:    { ...INITIAL_DYNASTY },
      characters: [],
      history:    [],
      currentEvent: null,
      pendingSuccession: false,
      dynastySurname: '',
    })
  },
}))
