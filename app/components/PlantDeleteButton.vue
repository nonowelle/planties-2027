<script setup lang="ts">
const props = defineProps<{ plant: { id: number, name: string } }>()

const store = usePlantsStore()
const toast = useToast()
const open = ref(false)

async function remove() {
  const { id, name } = props.plant
  try {
    await store.deletePlant(id)
  }
  catch {
    toast.add({ title: `We couldn't delete ${name}`, description: 'Please try again.', color: 'error' })
    return
  }
  open.value = false
  toast.add({ title: `${name} deleted`, color: 'success' })
  await navigateTo('/collection')
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="`Delete ${plant.name}?`"
    description="Its photos, care log and comments will be deleted too. This can't be undone."
  >
    <UButton color="error" variant="outline" icon="i-lucide-trash-2">
      Delete
    </UButton>

    <template #footer>
      <UButton color="error" loading-auto @click="remove">
        Delete plant
      </UButton>
      <UButton color="neutral" variant="ghost" @click="open = false">
        Cancel
      </UButton>
    </template>
  </UModal>
</template>
