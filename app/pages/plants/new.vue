<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Add a plant' })

const store = usePlantsStore()
const toast = useToast()

async function save(form: PlantForm) {
  const id = await store.createPlant(form)
  toast.add({ title: `${form.name} added to your collection`, color: 'success' })
  await navigateTo(`/plants/${id}`)
}
</script>

<template>
  <UContainer class="max-w-xl py-12">
    <h1 class="mb-8 text-3xl font-bold">
      Add a plant
    </h1>
    <PlantForm cancel-to="/collection" :save="save" />
  </UContainer>
</template>
