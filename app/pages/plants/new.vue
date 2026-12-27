<script setup lang="ts">
import type { PhotoChanges } from '~/components/PlantForm.vue'

definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Add a plant' })

const store = usePlantsStore()
const toast = useToast()

async function save(form: PlantForm, photos: PhotoChanges) {
  const id = await store.createPlant(form)
  const failures = await store.savePhotos(id, photos)
  toast.add({ title: `${form.name} added to your collection`, color: 'success' })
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
  <UContainer class="max-w-2xl py-12">
    <h1 class="mb-8 text-4xl font-bold tracking-tight sm:text-5xl">
      Add a plant
    </h1>
    <PlantForm cancel-to="/collection" :save="save" />
  </UContainer>
</template>
