import eventsData from '../data/events.json'

export function pickEvent(gameState) {
  const { characters, dynasty } = gameState
  const head = characters.find(c => c.isHead && c.alive)
  if (!head) return null

  const hasChildren = characters.some(c => c.alive && !c.isHead && c.parentIds.includes(head.id))

  const eligible = eventsData.filter(ev => {
    if (!ev.condition) return true
    const cond = ev.condition
    if (cond.hasChildren && !hasChildren) return false
    if (cond.skill && head.skills[cond.skill] < cond.min) return false
    return true
  })

  // Weighted random
  const totalWeight = eligible.reduce((s, e) => s + e.weight, 0)
  let roll = Math.random() * totalWeight
  for (const ev of eligible) {
    roll -= ev.weight
    if (roll <= 0) return ev
  }
  return eligible[eligible.length - 1]
}

export function applyEventChoice(gameState, event, choiceIndex) {
  const choice = event.choices[choiceIndex]
  if (!choice) return gameState

  const effect = choice.effect
  let { dynasty, characters } = gameState

  let wealth   = dynasty.wealth   + (effect.wealth   ?? 0)
  let prestige = dynasty.prestige + (effect.prestige ?? 0)

  // Clamp wealth to 0 minimum
  wealth = Math.max(0, wealth)

  // Reputation
  let reputation = dynasty.reputation
  if (effect.reputation) reputation = effect.reputation

  // Estate bonus
  let estateLevel = dynasty.estateLevel
  if (effect.estate_bonus) {
    estateLevel = Math.min(6, estateLevel + effect.estate_bonus)
  }

  // Heir skill bonus
  if (effect.heir_skill_bonus) {
    const head = characters.find(c => c.isHead && c.alive)
    const children = characters.filter(c =>
      c.alive && !c.isHead && c.parentIds.includes(head?.id)
    )
    if (children.length) {
      const target = children[Math.floor(Math.random() * children.length)]
      characters = characters.map(c =>
        c.id === target.id
          ? { ...c, skills: { ...c.skills, [effect.heir_skill_bonus]: (c.skills[effect.heir_skill_bonus] ?? 1) + 2 } }
          : c
      )
    }
  }

  return {
    ...gameState,
    characters,
    dynasty: { ...dynasty, wealth, prestige, reputation, estateLevel },
  }
}
