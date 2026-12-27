<script setup lang="ts">
const { title = 'We couldn\'t load the plants' } = defineProps<{ title?: string }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <UAlert
    color="error"
    variant="subtle"
    icon="i-lucide-circle-alert"
    :title="title"
    :actions="[{ label: 'Try again', color: 'error', variant: 'outline', onClick: () => $emit('retry') }]"
  />
</template>
