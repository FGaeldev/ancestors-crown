import { useGameStore } from '../store/gameStore'

export default function EventModal() {
  const { currentEvent, resolveEvent } = useGameStore()
  if (!currentEvent) return null

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-stone-900 border border-amber-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
        <div className="space-y-1">
          <p className="text-amber-500 text-xs uppercase tracking-widest">Event</p>
          <h2 className="text-amber-100 text-xl font-semibold">{currentEvent.title}</h2>
        </div>

        <p className="text-stone-300 text-sm leading-relaxed">{currentEvent.description}</p>

        <div className="space-y-2 pt-1">
          {currentEvent.choices.map((choice, i) => (
            <button
              key={i}
              onClick={() => resolveEvent(i)}
              className="w-full text-left px-4 py-3 rounded-lg bg-stone-800 border border-stone-600 hover:border-amber-600 hover:bg-stone-700 text-stone-200 text-sm transition-all duration-150"
            >
              <span className="text-amber-500 mr-2">›</span>
              {choice.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
