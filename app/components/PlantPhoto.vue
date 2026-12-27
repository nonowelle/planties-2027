<script setup lang="ts">
defineProps<{
  url?: string | null
  plant: { id: number, name: string, family: PlantFamily }
}>()
</script>

<template>
  <!-- Always shown at 4:5. -->
  <img v-if="url" :src="resizedPhoto(url, 640, 800)" :alt="plant.name" class="size-full object-cover">
  <div v-else class="flex size-full items-end justify-center" :class="familyTint(plant.family)">
    <PlantArt :family="plant.family" :seed="plant.id" class="h-[82%] w-full" />
  </div>
</template>
