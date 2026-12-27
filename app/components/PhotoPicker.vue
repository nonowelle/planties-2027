<script setup lang="ts">
const props = defineProps<{ existing: { id: number, url: string }[] }>()

/** New photos to upload, and ids of existing ones to remove, once the form is saved. */
const added = defineModel<File[]>('added', { required: true })
const removed = defineModel<number[]>('removed', { required: true })

const input = useTemplateRef('input')
const problem = ref('')
const previews = new Map<File, string>()

const kept = computed(() => props.existing.filter(photo => !removed.value.includes(photo.id)))
const room = computed(() => PHOTOS_PER_PLANT - kept.value.length - added.value.length)

function preview(file: File) {
  if (!previews.has(file)) previews.set(file, URL.createObjectURL(file))
  return previews.get(file)!
}
onBeforeUnmount(() => previews.forEach(url => URL.revokeObjectURL(url)))

function pick(event: Event) {
  const element = event.target as HTMLInputElement
  const files = [...element.files ?? []]
  // Lets the same file be picked again after removing it.
  element.value = ''

  const usable = files.filter(file => PHOTO_TYPES.includes(file.type) && file.size <= PHOTO_MAX_BYTES)
  const accepted = usable.slice(0, room.value)

  problem.value = ''
  if (usable.length < files.length) problem.value = 'Some files were skipped: photos must be JPEG, PNG or WebP, up to 10 MB each.'
  else if (accepted.length < usable.length) problem.value = `Some photos were skipped: a plant can have up to ${PHOTOS_PER_PLANT}.`

  added.value = [...added.value, ...accepted]
}
</script>

<template>
  <fieldset>
    <legend class="mb-2 text-sm font-medium">
      Photos
    </legend>

    <ul v-if="kept.length || added.length" class="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
      <li v-for="(photo, index) in kept" :key="photo.id" class="relative">
        <img :src="resizedPhoto(photo.url, 300, 300)" :alt="`Photo ${index + 1}`" class="aspect-square w-full rounded-md object-cover">
        <UButton
          icon="i-lucide-x"
          color="neutral"
          size="xs"
          class="absolute right-1 top-1 rounded-full"
          :aria-label="`Remove photo ${index + 1}`"
          @click="removed = [...removed, photo.id]"
        />
      </li>
      <li v-for="file in added" :key="preview(file)" class="relative">
        <img :src="preview(file)" :alt="file.name" class="aspect-square w-full rounded-md object-cover">
        <UButton
          icon="i-lucide-x"
          color="neutral"
          size="xs"
          class="absolute right-1 top-1 rounded-full"
          :aria-label="`Remove ${file.name}`"
          @click="added = added.filter(other => other !== file)"
        />
      </li>
    </ul>

    <input ref="input" type="file" multiple hidden :accept="PHOTO_TYPES.join(',')" @change="pick">
    <UButton
      color="neutral"
      variant="outline"
      icon="i-lucide-image-plus"
      :disabled="room <= 0"
      @click="input?.click()"
    >
      Add photos
    </UButton>
    <p v-if="problem" role="alert" class="mt-2 text-sm text-error">
      {{ problem }}
    </p>
  </fieldset>
</template>
