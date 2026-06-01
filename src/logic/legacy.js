export const ESTATE_NAMES = ['Hut','House','Manor','Estate','Castle','Palace']

export function getLegacyScore(dynasty, characters) {
  const wealthScore   = Math.floor(dynasty.wealth   / 10)
  const prestigeScore = Math.floor(dynasty.prestige / 5)
  const familyScore   = characters.filter(c => c.alive).length * 5
  const estateScore   = dynasty.estateLevel * 10
  const genScore      = dynasty.generation  * 15

  return {
    wealth:   wealthScore,
    prestige: prestigeScore,
    family:   familyScore,
    estate:   estateScore,
    lineage:  genScore,
    total:    wealthScore + prestigeScore + familyScore + estateScore + genScore,
  }
}

export function getLegacyRank(total) {
  if (total >= 300) return 'Legendary Dynasty'
  if (total >= 200) return 'Noble House'
  if (total >= 120) return 'Established Family'
  if (total >= 60)  return 'Rising Clan'
  return 'Humble Origins'
}
