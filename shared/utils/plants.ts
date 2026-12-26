export const PLANT_FAMILIES = ['Cacti', 'Palm', 'Flower', 'Green plant'] as const

export type PlantFamily = (typeof PLANT_FAMILIES)[number]
