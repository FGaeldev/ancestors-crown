import { useGameStore } from './store/gameStore'
import SetupScreen from './components/SetupScreen'
import CharacterCard from './components/CharacterCard'
import StatPanel from './components/StatPanel'
import HistoryLog from './components/HistoryLog'
import FamilyTree from './components/FamilyTree'
import EventModal from './components/EventModal'
import SuccessionScreen from './components/SuccessionScreen'
import GameOverScreen from './components/GameOverScreen'
import { useState } from 'react'

export default function App() {
  const { phase, characters, advanceTurn, dynasty, resetGame } = useGameStore()
  const [tab, setTab] = useState('tree') // tree | chronicle

  if (phase === 'setup') return <SetupScreen />

  const head = characters.find(c => c.isHead && c.alive)

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 flex flex-col">
      {/* Header */}
      <header className="border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-amber-400 font-semibold text-sm">{dynasty.name}</h1>
          <p className="text-stone-600 text-xs">Ancestor's Crown</p>
        </div>
        <button
          onClick={() => { if (confirm('Abandon this dynasty?')) resetGame() }}
          className="text-stone-600 hover:text-stone-400 text-xs transition-colors"
        >
          Abandon
        </button>
      </header>

      <div className="flex-1 flex flex-col md:flex-row gap-0 overflow-hidden">
        {/* Left — Stats + Head */}
        <aside className="w-full md:w-72 shrink-0 border-b md:border-b-0 md:border-r border-stone-800 p-4 space-y-4 overflow-y-auto">
          <StatPanel />
          {head && (
            <div>
              <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">Current Head</p>
              <CharacterCard character={head} />
            </div>
          )}
        </aside>

        {/* Center — Main action area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-stone-800">
            {['tree', 'chronicle'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-3 text-xs uppercase tracking-widest transition-colors capitalize ${
                  tab === t
                    ? 'text-amber-400 border-b-2 border-amber-500'
                    : 'text-stone-600 hover:text-stone-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {tab === 'tree'      && <FamilyTree />}
            {tab === 'chronicle' && <HistoryLog />}
          </div>
        </main>
      </div>

      {/* Footer action */}
      <footer className="border-t border-stone-800 px-4 py-3 flex items-center justify-between">
        <p className="text-stone-600 text-xs">
          {characters.filter(c => c.alive).length} living · {characters.filter(c => !c.alive).length} deceased
        </p>
        <button
          onClick={advanceTurn}
          disabled={phase === 'event' || phase === 'succession'}
          className="px-6 py-2 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-800 disabled:text-stone-600 text-amber-100 rounded-lg text-sm font-medium transition-colors"
        >
          Advance Year →
        </button>
      </footer>

      {/* Overlays */}
      <EventModal />
      <SuccessionScreen />
      <GameOverScreen />
    </div>
  )
}
