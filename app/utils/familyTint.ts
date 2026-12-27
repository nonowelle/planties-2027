const TINTS: Record<PlantFamily, string> = {
  'Cacti': 'bg-tint-cacti',
  'Palm': 'bg-tint-palm',
  'Flower': 'bg-tint-flower',
  'Green plant': 'bg-tint-green',
}

/** The background colour that goes with a plant family. */
export function familyTint(family: PlantFamily) {
  return TINTS[family]
}
