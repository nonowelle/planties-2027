<script setup lang="ts">
// Asks before deleting. The default slot is the button that opens the question.
const props = defineProps<{
  title: string
  description: string
  confirmLabel: string
  remove: () => Promise<void>
}>()

const open = ref(false)
const failed = ref(false)
watch(open, () => failed.value = false)

async function confirm() {
  failed.value = false
  try {
    await props.remove()
    open.value = false
  }
  catch {
    failed.value = true
  }
}
</script>

<template>
  <UModal v-model:open="open" :title="title" :description="description">
    <slot />

    <template v-if="failed" #body>
      <p role="alert" class="text-error">
        That didn't work. Please try again.
      </p>
    </template>

    <template #footer>
      <UButton color="error" loading-auto @click="confirm">
        {{ confirmLabel }}
      </UButton>
      <UButton color="neutral" variant="ghost" @click="open = false">
        Cancel
      </UButton>
    </template>
  </UModal>
</template>
