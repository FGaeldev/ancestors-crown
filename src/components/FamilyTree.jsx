import { useGameStore } from '../store/gameStore'
import CharacterCard from './CharacterCard'

export default function FamilyTree() {
  const { characters } = useGameStore()
  const alive = characters.filter(c => c.alive)
  const dead  = characters.filter(c => !c.alive)

  return (
    <div className="space-y-4">
      <div>
        <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">Living</p>
        <div className="space-y-2">
          {alive.map(c => (
            <CharacterCard key={c.id} character={c} compact />
          ))}
        </div>
      </div>

      {dead.length > 0 && (
        <div>
          <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">Deceased</p>
          <div className="space-y-1.5">
            {dead.slice(-8).map(c => (
              <div key={c.id} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-800/50 border border-stone-700/50">
                <span className="text-stone-600 text-xs">†</span>
                <span className="text-stone-500 text-xs">{c.name}</span>
                <span className="text-stone-600 text-xs ml-auto">
                  {c.bornYear}–{c.diedYear}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
