<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'All plants' })
</script>

<template>
  <UContainer class="py-12">
    <h1 class="text-3xl font-bold">
      All plants
    </h1>
    <p class="mt-4 text-muted">
      Everyone's plants will appear here.
    </p>
  </UContainer>
</template>
