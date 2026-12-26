<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'My collection' })
</script>

<template>
  <UContainer class="py-12">
    <h1 class="text-3xl font-bold">
      My collection
    </h1>
    <p class="mt-4 text-muted">
      Your plants will appear here.
    </p>
  </UContainer>
</template>
