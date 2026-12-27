<script setup lang="ts">
import type { PhotoChanges } from '~/components/PlantForm.vue'

definePageMeta({
  middleware: 'auth',
  validate: route => /^\d+$/.test(String(route.params.id)),
})

const store = usePlantsStore()
const toast = useToast()
const { plant, isOwner } = await usePlantPage()
useSeoMeta({ title: () => `Edit ${plant.value?.name}` })

if (!isOwner.value) {
  throw createError({ status: 403, message: 'You can only edit your own plants.', fatal: true })
}

async function save(form: PlantForm, photos: PhotoChanges) {
  const { id } = plant.value!
  await store.updatePlant(id, form)
  const failures = await store.savePhotos(id, photos)
  if (photos.added.length || photos.removed.length) {
    // Everything is saved by now, so a failed refresh must not look like a failed save.
    await store.fetchPlant(id).catch(() => {})
  }
  toast.add({ title: 'Changes saved', color: 'success' })
  if (failures) {
    toast.add({
      title: 'Some photos couldn\'t be saved',
      description: 'The rest of your plant is saved. Edit it to try the photos again.',
      color: 'error',
    })
  }
  await navigateTo(`/plants/${id}`)
}
</script>

<template>
  <UContainer v-if="plant" class="max-w-2xl py-12">
    <h1 class="mb-8 text-4xl font-bold tracking-tight sm:text-5xl wrap-break-word">
      Edit {{ plant.name }}
    </h1>
    <PlantForm :plant="plant" :cancel-to="`/plants/${plant.id}`" :save="save" />
  </UContainer>
</template>
