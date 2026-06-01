import { useGameStore } from '../store/gameStore'
import { useRef, useEffect } from 'react'

export default function HistoryLog() {
  const { history } = useGameStore()
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history.length])

  return (
    <div className="bg-stone-900 border border-stone-700 rounded-xl flex flex-col h-full">
      <div className="px-4 py-3 border-b border-stone-700">
        <p className="text-stone-400 text-xs uppercase tracking-widest">Chronicle</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5 text-sm">
        {history.map((entry, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-stone-600 text-xs w-10 shrink-0 pt-0.5">
              {entry.year}
            </span>
            <span className={`text-xs leading-relaxed ${
              entry.text.startsWith('[Event]') ? 'text-amber-300' : 'text-stone-400'
            }`}>
              {entry.text.replace('[Event] ', '')}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
