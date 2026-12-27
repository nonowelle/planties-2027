<script setup lang="ts">
const props = defineProps<{ plant: PlantDetails }>()

const selected = ref(0)
const current = computed(() => props.plant.photos[selected.value] ?? props.plant.photos[0])
</script>

<template>
  <div class="w-full sm:max-w-80">
    <div class="aspect-4/5 overflow-hidden rounded-xl">
      <PlantPhoto :url="current?.url" :plant="plant" />
    </div>
    <ul v-if="plant.photos.length > 1" class="mt-3 grid grid-cols-5 gap-3">
      <li v-for="(photo, index) in plant.photos" :key="photo.id">
        <button
          type="button"
          class="block w-full overflow-hidden rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
          :class="photo.id === current?.id ? 'ring-3 ring-inverted' : 'opacity-70 hover:opacity-100'"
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
