<script setup lang="ts">
defineProps<{ plants: PlantSummary[] }>()

const { user } = useUserSession()
</script>

<template>
  <ul class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
    <li v-for="plant in plants" :key="plant.id" class="group relative min-w-0">
      <div class="aspect-4/5 overflow-hidden rounded-2xl outline-offset-3 outline-primary group-has-focus-visible:outline-2">
        <PlantPhoto
          :url="plant.photoUrl"
          :plant="plant"
          class="duration-500 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-104"
        />
      </div>
      <h2 class="mt-4 text-lg font-semibold leading-tight wrap-break-word sm:text-xl">
        <!-- The link covers the whole card. -->
        <NuxtLink :to="`/plants/${plant.id}`" class="outline-none after:absolute after:inset-0">
          {{ plant.name }}
        </NuxtLink>
      </h2>
      <p class="mt-1 text-sm text-muted wrap-break-word">
        {{ plant.family }} · {{ plant.owner.id === user?.id ? 'Your plant' : `${plant.owner.name}'s plant` }}
      </p>
    </li>
  </ul>
</template>
