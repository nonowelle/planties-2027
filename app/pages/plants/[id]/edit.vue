<script setup lang="ts">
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

async function save(form: PlantForm) {
  const { id } = plant.value!
  await store.updatePlant(id, form)
  toast.add({ title: 'Changes saved', color: 'success' })
  await navigateTo(`/plants/${id}`)
}
</script>

<template>
  <UContainer v-if="plant" class="max-w-xl py-12">
    <h1 class="mb-8 text-3xl font-bold">
      Edit {{ plant.name }}
    </h1>
    <PlantForm :plant="plant" :cancel-to="`/plants/${plant.id}`" :save="save" />
  </UContainer>
</template>
