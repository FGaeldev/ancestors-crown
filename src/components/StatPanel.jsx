import { ESTATE_NAMES, getLegacyScore, getLegacyRank } from '../logic/legacy'
import { useGameStore } from '../store/gameStore'

const REP_COLORS = {
  unknown:   'text-stone-400',
  honorable: 'text-emerald-400',
  ruthless:  'text-red-400',
  religious: 'text-purple-400',
  wealthy:   'text-yellow-400',
}

export default function StatPanel() {
  const { dynasty, characters, year } = useGameStore()
  const alive   = characters.filter(c => c.alive).length
  const score   = getLegacyScore(dynasty, characters)
  const rank    = getLegacyRank(score.total)
  const estate  = ESTATE_NAMES[(dynasty.estateLevel ?? 1) - 1] ?? 'Hut'
  const repColor = REP_COLORS[dynasty.reputation] ?? 'text-stone-400'

  return (
    <div className="space-y-3">
      {/* Year & Gen */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-stone-500">Year {year}</span>
        <span className="text-stone-500">Generation {dynasty.generation}</span>
      </div>

      {/* Main stats */}
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Wealth" value={`${dynasty.wealth} ⌛`} />
        <Stat label="Prestige" value={dynasty.prestige} />
        <Stat label="Living Members" value={alive} />
        <Stat label="Estate" value={estate} />
      </div>

      {/* Reputation */}
      <div className="bg-stone-800 border border-stone-700 rounded-lg px-3 py-2 flex items-center justify-between">
        <span className="text-stone-500 text-xs uppercase tracking-wider">Reputation</span>
        <span className={`text-sm font-medium capitalize ${repColor}`}>{dynasty.reputation}</span>
      </div>

      {/* Legacy score */}
      <div className="bg-stone-800 border border-amber-900 rounded-lg px-3 py-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-stone-500 text-xs uppercase tracking-wider">Legacy</span>
          <span className="text-amber-400 text-sm font-semibold">{score.total} pts</span>
        </div>
        <p className="text-amber-200 text-xs font-medium">{rank}</p>
        <div className="w-full bg-stone-700 rounded-full h-1.5">
          <div
            className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (score.total / 300) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="bg-stone-800 border border-stone-700 rounded-lg px-3 py-2">
      <p className="text-stone-500 text-xs">{label}</p>
      <p className="text-amber-100 text-sm font-medium mt-0.5">{value}</p>
    </div>
  )
}
