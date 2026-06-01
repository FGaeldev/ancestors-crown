import { useGameStore } from '../store/gameStore'
import { getLegacyScore, getLegacyRank } from '../logic/legacy'

export default function GameOverScreen() {
  const { phase, dynasty, characters, year, history, resetGame } = useGameStore()
  if (phase !== 'gameover') return null

  const score = getLegacyScore(dynasty, characters)
  const rank  = getLegacyRank(score.total)

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="bg-stone-900 border border-stone-700 rounded-2xl max-w-md w-full p-7 space-y-6 text-center">
        <div className="space-y-1">
          <p className="text-red-500 text-xs uppercase tracking-widest">The House Has Fallen</p>
          <h2 className="text-amber-100 text-2xl font-bold">{dynasty.name}</h2>
          <p className="text-stone-500 text-sm">Survived {year} years · {dynasty.generation} generations</p>
        </div>

        <div className="bg-stone-800 rounded-xl p-4 space-y-3">
          <p className="text-amber-400 text-3xl font-bold">{score.total}</p>
          <p className="text-amber-200 text-sm font-medium">{rank}</p>
          <div className="grid grid-cols-2 gap-2 pt-2 text-left">
            <ScoreLine label="Wealth"   val={score.wealth} />
            <ScoreLine label="Prestige" val={score.prestige} />
            <ScoreLine label="Family"   val={score.family} />
            <ScoreLine label="Estate"   val={score.estate} />
            <ScoreLine label="Lineage"  val={score.lineage} />
          </div>
        </div>

        <div className="bg-stone-800/50 rounded-xl p-4 max-h-36 overflow-y-auto space-y-1 text-left">
          <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">Final Chronicle</p>
          {history.slice(-8).map((entry, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-stone-600 text-xs w-8 shrink-0">{entry.year}</span>
              <span className="text-stone-400 text-xs">{entry.text.replace('[Event] ', '')}</span>
            </div>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="w-full py-3 bg-amber-700 hover:bg-amber-600 text-amber-100 rounded-lg font-medium text-sm transition-colors"
        >
          Begin Anew
        </button>
      </div>
    </div>
  )
}

function ScoreLine({ label, val }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-stone-500 text-xs">{label}</span>
      <span className="text-amber-300 text-xs font-medium">{val}</span>
    </div>
  )
}
