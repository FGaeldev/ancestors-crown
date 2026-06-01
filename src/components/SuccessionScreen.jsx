import { useGameStore } from '../store/gameStore'
import { getLifeStage } from '../logic/character'

export default function SuccessionScreen() {
  const { phase, characters, succeedTo, dynasty } = useGameStore()
  if (phase !== 'succession') return null

  const candidates = characters.filter(c => c.alive && !c.isHead)
  const deadHead   = characters.find(c => c.isHead && !c.alive)

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-stone-900 border border-red-900 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
        <div className="space-y-1 border-b border-stone-700 pb-4">
          <p className="text-red-400 text-xs uppercase tracking-widest">Succession Crisis</p>
          <h2 className="text-amber-100 text-xl font-semibold">The Head Has Fallen</h2>
          {deadHead && (
            <p className="text-stone-400 text-sm">{deadHead.name} has died. The dynasty must continue.</p>
          )}
        </div>

        {candidates.length === 0 ? (
          <div className="text-center py-6 space-y-3">
            <p className="text-red-400 text-lg font-medium">No heirs remain.</p>
            <p className="text-stone-400 text-sm">The house has no one to carry on its legacy.</p>
            <button
              onClick={() => succeedTo(null)}
              className="px-6 py-2 bg-red-900 text-red-200 rounded-lg text-sm hover:bg-red-800 transition-colors"
            >
              Accept Defeat
            </button>
          </div>
        ) : (
          <>
            <p className="text-stone-400 text-sm">Choose the next head of House {dynasty.name}:</p>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {candidates.map(c => (
                <button
                  key={c.id}
                  onClick={() => succeedTo(c.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-stone-800 border border-stone-600 hover:border-amber-500 hover:bg-stone-700 text-left transition-all duration-150"
                >
                  <div className="w-9 h-9 rounded-full bg-amber-900 border border-amber-600 flex items-center justify-center text-amber-200 font-bold text-sm shrink-0">
                    {c.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-amber-100 text-sm font-medium">{c.name}</p>
                    <p className="text-stone-400 text-xs">{getLifeStage(c.age)} · Age {c.age}</p>
                  </div>
                  {c.age < 18 && (
                    <span className="text-xs text-yellow-600 bg-yellow-950 px-2 py-0.5 rounded-full shrink-0">Minor</span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
