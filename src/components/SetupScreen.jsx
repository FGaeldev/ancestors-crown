import { useState, useEffect } from 'react'
import { useGameStore, hasSaveData } from '../store/gameStore'

export default function SetupScreen() {
  const [name, setName]       = useState('')
  const [hasSave, setHasSave] = useState(false)
  const startGame = useGameStore(s => s.startGame)
  const loadGame  = useGameStore(s => s.loadGame)
  const deleteSave = useGameStore(s => s.deleteSave)

  useEffect(() => { setHasSave(hasSaveData()) }, [])

  const handleStart = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    startGame(trimmed)
  }

  const handleLoad = () => { loadGame() }

  const handleDelete = () => {
    deleteSave()
    setHasSave(false)
  }

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center p-4">
      <div className="max-w-sm w-full space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-amber-400 text-4xl font-bold tracking-tight">Ancestor's Crown</h1>
          <p className="text-stone-500 text-sm">A dynasty simulation across generations</p>
        </div>

        {hasSave && (
          <div className="bg-stone-900 border border-stone-700 rounded-lg p-4 space-y-3">
            <p className="text-stone-300 text-sm">A saved dynasty was found.</p>
            <div className="flex gap-2">
              <button
                onClick={handleLoad}
                className="flex-1 py-2 bg-amber-700 hover:bg-amber-600 text-amber-100 rounded-lg font-medium text-sm transition-colors"
              >
                Continue
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-2 bg-stone-800 hover:bg-red-900 text-stone-400 hover:text-red-300 rounded-lg text-sm transition-colors"
                title="Delete save"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div className="text-left space-y-1">
            <label className="text-stone-400 text-xs uppercase tracking-wider">
              {hasSave ? 'Or start a new dynasty' : 'Dynasty Name'}
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleStart()}
              placeholder="e.g. House Ashford"
              className="w-full bg-stone-800 border border-stone-600 rounded-lg px-4 py-3 text-amber-100 placeholder-stone-600 text-sm focus:outline-none focus:border-amber-600 transition-colors"
            />
          </div>

          <button
            onClick={handleStart}
            disabled={!name.trim()}
            className="w-full py-3 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-800 disabled:text-stone-600 text-amber-100 rounded-lg font-medium text-sm transition-colors"
          >
            Begin the Legacy
          </button>
        </div>

        <div className="text-stone-700 text-xs space-y-1">
          <p>Guide your family through centuries.</p>
          <p>Every death begins a new chapter.</p>
        </div>
      </div>
    </div>
  )
}
