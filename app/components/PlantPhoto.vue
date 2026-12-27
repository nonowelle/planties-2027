<script setup lang="ts">
const { width = 640 } = defineProps<{ url?: string | null, name: string, width?: number }>()
</script>

<template>
  <!-- Always shown at 4:5. -->
  <img v-if="url" :src="resizedPhoto(url, width, width * 1.25)" :alt="name" class="size-full object-cover">
  <div v-else class="flex size-full items-center justify-center bg-primary/10">
    <UIcon name="i-lucide-sprout" class="size-16 text-primary/50" />
  </div>
</template>
