import traitsData from "../data/traits.json";
import { getLifeStage } from "../logic/character";

const SKILL_LABELS = {
  leadership: "Leadership",
  diplomacy: "Diplomacy",
  trade: "Trade",
  combat: "Combat",
  stewardship: "Stewardship",
  learning: "Learning",
};

export default function CharacterCard({ character, compact = false }) {
  if (!character) return null;
  const stage = getLifeStage(character.age);
  const traitObjs = character.traits
    .map((id) => traitsData.find((t) => t.id === id))
    .filter(Boolean);

  if (compact) {
    return (
      <div className="bg-stone-800 border border-stone-600 rounded-lg p-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-900 border border-amber-600 flex items-center justify-center text-amber-200 font-bold text-sm shrink-0">
          {character.name[0]}
        </div>
        <div className="min-w-0">
          <p className="text-amber-100 font-medium text-sm truncate">
            {character.name}
          </p>
          <p className="text-stone-400 text-xs">
            {stage} · Age {character.age}
          </p>
        </div>
        {character.isHead && (
          <span className="ml-auto text-xs bg-amber-900 text-amber-300 px-2 py-0.5 rounded-full shrink-0">
            Head
          </span>
        )}
        {!character.alive && (
          <span className="ml-auto text-xs bg-stone-700 text-stone-400 px-2 py-0.5 rounded-full shrink-0">
            †
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="bg-stone-800 border border-stone-600 rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-amber-900 border-2 border-amber-500 flex items-center justify-center text-amber-100 font-bold text-xl shrink-0">
          {character.name[0]}
        </div>
        <div>
          <h2 className="text-amber-100 font-semibold text-lg leading-tight">
            {character.name}
          </h2>
          <p className="text-stone-400 text-sm">
            {stage} · Age {character.age}
          </p>
          {character.isHead && (
            <span className="text-xs bg-amber-900 text-amber-300 px-2 py-0.5 rounded-full">
              Family Head
            </span>
          )}
        </div>
      </div>

      {/* Traits */}
      <div>
        <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">
          Traits
        </p>
        <div className="flex flex-wrap gap-1.5">
          {traitObjs.map((t) => (
            <span
              key={t.id}
              className="text-xs bg-stone-700 text-stone-300 border border-stone-600 px-2 py-0.5 rounded-full"
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <p className="text-stone-500 text-xs uppercase tracking-wider mb-2">
          Skills
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {Object.entries(character.skills).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-stone-400 text-xs">
                {SKILL_LABELS[key]}
              </span>
              <span className="text-amber-400 text-xs font-medium">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
