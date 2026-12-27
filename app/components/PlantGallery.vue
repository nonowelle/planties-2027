<script setup lang="ts">
const props = defineProps<{ photos: { id: number, url: string }[], name: string }>()

const selected = ref(0)
const current = computed(() => props.photos[selected.value] ?? props.photos[0])
</script>

<template>
  <div class="w-full max-w-80">
    <div class="aspect-4/5 overflow-hidden rounded-lg">
      <PlantPhoto :url="current?.url" :name="name" />
    </div>
    <ul v-if="photos.length > 1" class="mt-3 grid grid-cols-5 gap-3">
      <li v-for="(photo, index) in photos" :key="photo.id">
        <button
          type="button"
          class="block w-full overflow-hidden rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
          :class="photo.id === current?.id ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'"
          :aria-label="`Show photo ${index + 1}`"
          :aria-pressed="photo.id === current?.id"
          @click="selected = index"
        >
          <img :src="resizedPhoto(photo.url, 200, 200)" alt="" class="aspect-square w-full object-cover">
        </button>
      </li>
    </ul>
  </div>
</template>
