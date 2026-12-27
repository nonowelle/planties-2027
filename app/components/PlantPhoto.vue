<script setup lang="ts">
defineProps<{ url?: string | null, name: string }>()
</script>

<template>
  <!-- Always shown at 4:5. -->
  <img v-if="url" :src="resizedPhoto(url, 640, 800)" :alt="name" class="size-full object-cover">
  <div v-else class="flex size-full items-center justify-center bg-primary/10">
    <UIcon name="i-lucide-sprout" class="size-16 text-primary/50" />
  </div>
</template>
