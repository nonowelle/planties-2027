<script setup lang="ts">
// Shown in place of the grid. The default slot is for a button.
const { family = 'Green plant' } = defineProps<{ title: string, family?: PlantFamily | null }>()
</script>

<template>
  <div class="flex flex-col items-center gap-6 overflow-hidden rounded-2xl px-6 pt-12 text-center" :class="familyTint(family ?? 'Green plant')">
    <h2 class="text-2xl font-bold">
      {{ title }}
    </h2>
    <slot />
    <PlantArt :family="family ?? 'Green plant'" class="h-64" />
  </div>
</template>
