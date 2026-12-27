<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'My collection' })

const store = usePlantsStore()
const { error, refresh } = await useAsyncData('plants', () => store.fetchPlants().then(() => true))
</script>

<template>
  <UContainer class="py-12">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-3xl font-bold">
        My collection
      </h1>
      <UButton to="/plants/new" icon="i-lucide-plus">
        Add a plant
      </UButton>
    </div>

    <LoadError v-if="error" @retry="refresh()" />
    <PlantGrid v-else-if="store.mine.length" :plants="store.mine" />
    <p v-else class="text-muted">
      You don't have any plants yet.
    </p>
  </UContainer>
</template>
