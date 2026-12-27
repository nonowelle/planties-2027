export const usePlantsStore = defineStore('plants', () => {
  // Passes the session cookie along when the page is rendered on the server.
  const request = useRequestFetch()
  const { user } = useUserSession()

  const plants = ref<PlantSummary[]>([])
  const current = ref<PlantDetails | null>(null)

  const mine = computed(() => plants.value.filter(plant => plant.owner.id === user.value?.id))

  function inFamily(family: PlantFamily | null) {
    return family ? plants.value.filter(plant => plant.family === family) : plants.value
  }

  async function fetchPlants() {
    plants.value = await request<PlantSummary[]>('/api/plants')
  }

  async function fetchPlant(id: number) {
    // Don't show the previous plant while the next one loads.
    if (current.value?.id !== id) current.value = null
    current.value = await request<PlantDetails>(`/api/plants/${id}`)
  }

  async function createPlant(form: PlantForm) {
    const { id } = await $fetch('/api/plants', { method: 'POST', body: form })
    return id
  }

  async function updatePlant(id: number, form: PlantForm) {
    await $fetch(`/api/plants/${id}`, { method: 'PUT', body: form })
    if (current.value?.id === id) Object.assign(current.value, form)
  }

  /** Returns how many changes failed, so the rest are kept. */
  async function savePhotos(id: number, { added, removed }: { added: File[], removed: number[] }) {
    let failures = 0
    // Removals first, to make room; one at a time, to keep the photos in order.
    for (const photoId of removed) {
      await $fetch(`/api/plants/${id}/photos/${photoId}`, { method: 'DELETE' }).catch(() => failures++)
    }
    for (const file of added) {
      const body = new FormData()
      body.append('photo', await shrinkPhoto(file))
      await $fetch(`/api/plants/${id}/photos`, { method: 'POST', body }).catch(() => failures++)
    }
    return failures
  }

  async function deletePlant(id: number) {
    await $fetch(`/api/plants/${id}`, { method: 'DELETE' })
    plants.value = plants.value.filter(plant => plant.id !== id)
  }

  return { plants, current, mine, inFamily, fetchPlants, fetchPlant, createPlant, updatePlant, savePhotos, deletePlant }
})
