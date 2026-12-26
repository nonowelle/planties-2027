<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'All plants' })

const store = usePlantsStore()
const { error, refresh } = await useAsyncData('plants', () => store.fetchPlants().then(() => true))

// The filter lives in the URL, so it can be shared and survives a reload.
const route = useRoute()
const family = computed(() => PLANT_FAMILIES.find(name => name === route.query.family) ?? null)
const plants = computed(() => store.inFamily(family.value))

const filters = [
  { label: 'All', family: null },
  ...PLANT_FAMILIES.map(name => ({ label: name, family: name })),
]
</script>

<template>
  <UContainer class="py-12">
    <h1 class="text-3xl font-bold">
      All plants
    </h1>

    <nav class="my-8 flex flex-wrap gap-2" aria-label="Filter by family">
      <UButton
        v-for="filter in filters"
        :key="filter.label"
        :to="{ path: '/plants', query: filter.family ? { family: filter.family } : {} }"
        :color="filter.family === family ? 'primary' : 'neutral'"
        :variant="filter.family === family ? 'solid' : 'outline'"
        :aria-current="filter.family === family ? 'true' : undefined"
        class="rounded-full"
      >
        {{ filter.label }}
      </UButton>
    </nav>

    <LoadError v-if="error" @retry="refresh()" />
    <PlantGrid v-else-if="plants.length" :plants="plants" />
    <p v-else class="text-muted">
      {{ family ? 'No plants in this family yet.' : 'No plants yet.' }}
    </p>
  </UContainer>
</template>
