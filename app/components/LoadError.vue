<script setup lang="ts">
defineEmits<{ retry: [] }>()
</script>

<template>
  <UAlert
    color="error"
    variant="subtle"
    icon="i-lucide-circle-alert"
    title="We couldn't load the plants"
    :actions="[{ label: 'Try again', color: 'error', variant: 'outline', onClick: () => $emit('retry') }]"
  />
</template>
