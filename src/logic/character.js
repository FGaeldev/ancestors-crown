import traitsData from '../data/traits.json'

const FIRST_NAMES = [
  'Aldric','Beatrix','Cedric','Dorothea','Edmund','Felicia',
  'Godfrey','Helena','Isolde','Jasper','Katerina','Leopold',
  'Margaux','Nikolai','Ophelia','Percival','Rosalind','Sigmund',
  'Thalia','Ulric','Vivienne','Warrick','Xenia','Yorick','Zelda'
]
const SURNAMES = [
  'Ashford','Blackmoor','Crestwood','Dunmore','Everhart',
  'Fairfax','Greystone','Harwick','Ironside','Kelloway'
]

let _idCounter = 1
export const nextId = () => `char_${_idCounter++}`

export function randomName(gender = 'male') {
  const name = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]
  return name
}

export function randomSurname() {
  return SURNAMES[Math.floor(Math.random() * SURNAMES.length)]
}

export function pickRandomTraits(count = 2) {
  const pool = [...traitsData]
  const picked = []
  for (let i = 0; i < count && pool.length; i++) {
    const idx = Math.floor(Math.random() * pool.length)
    picked.push(pool.splice(idx, 1)[0].id)
  }
  return picked
}

export function inheritTraits(parentTraits = [], count = 2) {
  const inherited = []
  for (const tid of parentTraits) {
    if (Math.random() < 0.6) inherited.push(tid)
  }
  const extras = pickRandomTraits(count - inherited.length)
  const merged = [...new Set([...inherited, ...extras])]
  return merged.slice(0, count + 1)
}

export function baseSkills() {
  return {
    leadership:  Math.floor(Math.random() * 4) + 1,
    diplomacy:   Math.floor(Math.random() * 4) + 1,
    trade:       Math.floor(Math.random() * 4) + 1,
    combat:      Math.floor(Math.random() * 4) + 1,
    stewardship: Math.floor(Math.random() * 4) + 1,
    learning:    Math.floor(Math.random() * 4) + 1,
  }
}

export function applyTraitEffects(skills, traits) {
  const result = { ...skills }
  for (const tid of traits) {
    const trait = traitsData.find(t => t.id === tid)
    if (!trait) continue
    for (const [key, val] of Object.entries(trait.effect)) {
      if (key in result) result[key] = Math.max(1, result[key] + val)
    }
  }
  return result
}

export function getLifeStage(age) {
  if (age <= 12) return 'Child'
  if (age <= 17) return 'Teen'
  if (age <= 39) return 'Adult'
  if (age <= 59) return 'Middle Age'
  return 'Elder'
}

export function deathChance(age, traits) {
  const frail   = traits.includes('frail')   ? 0.04 : 0
  const healthy = traits.includes('healthy') ? -0.02 : 0
  if (age < 18) return 0.005 + frail
  if (age < 40) return 0.01  + frail + healthy
  if (age < 60) return 0.03  + frail + healthy
  if (age < 75) return 0.08  + frail + healthy
  return 0.18 + frail + healthy
}

export function createFounder(dynastySurname) {
  const traits = pickRandomTraits(2)
  const raw    = baseSkills()
  const skills = applyTraitEffects(raw, traits)
  return {
    id:       nextId(),
    name:     `${randomName()} ${dynastySurname}`,
    age:      30,
    gender:   'male',
    traits,
    skills,
    alive:    true,
    isHead:   true,
    parentIds:[],
    childIds: [],
    achievements: [],
    bornYear: 1,
    diedYear: null,
  }
}

export function createHeir(parent, dynastySurname, bornYear) {
  const traits = inheritTraits(parent.traits, 2)
  const raw    = baseSkills()
  const skills = applyTraitEffects(raw, traits)
  return {
    id:       nextId(),
    name:     `${randomName()} ${dynastySurname}`,
    age:      0,
    gender:   Math.random() < 0.5 ? 'male' : 'female',
    traits,
    skills,
    alive:    true,
    isHead:   false,
    parentIds:[parent.id],
    childIds: [],
    achievements: [],
    bornYear,
    diedYear: null,
  }
}
