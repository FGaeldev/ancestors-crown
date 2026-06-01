import { deathChance, getLifeStage, createHeir } from './character'

export function advanceYear(state) {
  const { characters, year, dynastySurname } = state
  const updated = characters.map(c => {
    if (!c.alive) return c
    return { ...c, age: c.age + 1 }
  })

  const events = []
  const deaths = []
  let newChars = []

  // Check deaths
  for (const c of updated) {
    if (!c.alive) continue
    const chance = deathChance(c.age, c.traits)
    if (Math.random() < chance) {
      deaths.push(c.id)
      events.push(`${c.name} has died at age ${c.age}.`)
    }
  }

  // Mark dead
  let final = updated.map(c =>
    deaths.includes(c.id)
      ? { ...c, alive: false, diedYear: year + 1 }
      : c
  )

  // Births: each living adult non-head female or head with spouse chance
  const head = final.find(c => c.isHead && c.alive)
  if (head && head.age >= 18 && head.age <= 50) {
    if (Math.random() < 0.3) {
      const heir = createHeir(head, dynastySurname, year + 1)
      final.find(c => c.id === head.id).childIds.push(heir.id)
      newChars.push(heir)
      events.push(`A child, ${heir.name}, was born to the family.`)
    }
  }

  final = [...final, ...newChars]

  return {
    characters: final,
    year: year + 1,
    pendingDeaths: deaths,
    yearEvents: events,
  }
}

export function selectSuccessor(characters, preferredId = null) {
  const candidates = characters.filter(c => c.alive && !c.isHead)
  if (!candidates.length) return null

  if (preferredId) {
    const chosen = candidates.find(c => c.id === preferredId)
    if (chosen) return chosen.id
  }

  // Default: highest age adult, prefer children of head
  const sorted = [...candidates].sort((a, b) => {
    if (a.age >= 18 && b.age < 18) return -1
    if (b.age >= 18 && a.age < 18) return 1
    return b.age - a.age
  })
  return sorted[0]?.id ?? null
}
