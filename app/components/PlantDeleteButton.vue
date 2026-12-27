<script setup lang="ts">
const props = defineProps<{ plant: { id: number, name: string } }>()

const store = usePlantsStore()
const toast = useToast()

async function remove() {
  const { id, name } = props.plant
  await store.deletePlant(id)
  toast.add({ title: `${name} deleted`, color: 'success' })
  await navigateTo('/collection')
}
</script>

<template>
  <ConfirmDelete
    :title="`Delete ${plant.name}?`"
    description="Its photos, care log and comments will be deleted too. This can't be undone."
    confirm-label="Delete plant"
    :remove="remove"
  >
    <UButton color="neutral" variant="ghost" class="hover:bg-default/50" icon="i-lucide-trash-2">
      Delete
    </UButton>
  </ConfirmDelete>
</template>
