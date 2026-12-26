/** Loads the plant in the URL, or shows the error page. Shared by the details and edit pages. */
export async function usePlantPage() {
  const id = Number(useRoute().params.id)
  const store = usePlantsStore()
  const { user } = useUserSession()

  const { error } = await useAsyncData(`plant-${id}`, () => store.fetchPlant(id).then(() => true))
  if (error.value) {
    throw createError({
      status: error.value.status ?? 500,
      message: error.value.status === 404
        ? 'We couldn\'t find that plant.'
        : 'We couldn\'t load that plant.',
      fatal: true,
    })
  }

  const plant = computed(() => store.current)
  const isOwner = computed(() => Boolean(user.value) && plant.value?.owner.id === user.value?.id)
  return { plant, isOwner }
}
