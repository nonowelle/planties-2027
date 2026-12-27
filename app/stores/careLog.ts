/** The care log of the plant being viewed. */
export const useCareLogStore = defineStore('careLog', () => {
  const request = useRequestFetch()

  const plantId = ref<number | null>(null)
  const entries = ref<CareEntry[]>([])

  async function fetchEntries(id: number) {
    // Never show one plant's log on another plant's page.
    if (plantId.value !== id) entries.value = []
    plantId.value = id
    entries.value = await request<CareEntry[]>(`/api/plants/${id}/care`)
  }

  async function addEntry(form: CareForm) {
    const entry = await $fetch<CareEntry>(`/api/plants/${plantId.value}/care`, { method: 'POST', body: form })
    entries.value = [entry, ...entries.value]
  }

  async function deleteEntry(id: number) {
    await $fetch(`/api/plants/${plantId.value}/care/${id}`, { method: 'DELETE' })
    entries.value = entries.value.filter(entry => entry.id !== id)
  }

  return { plantId, entries, fetchEntries, addEntry, deleteEntry }
})
