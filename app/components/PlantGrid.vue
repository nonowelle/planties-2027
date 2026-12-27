<script setup lang="ts">
defineProps<{ plants: PlantSummary[] }>()

const { user } = useUserSession()
</script>

<template>
  <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <li
      v-for="plant in plants"
      :key="plant.id"
      class="relative overflow-hidden rounded-lg border border-default transition hover:border-primary focus-within:border-primary"
    >
      <div class="aspect-4/5">
        <PlantPhoto :url="plant.photoUrl" :name="plant.name" />
      </div>
      <div class="p-4">
        <h2 class="text-lg font-semibold">
          <!-- The link covers the whole card. -->
          <NuxtLink :to="`/plants/${plant.id}`" class="after:absolute after:inset-0">
            {{ plant.name }}
          </NuxtLink>
        </h2>
        <p class="mt-1 text-sm text-muted">
          {{ plant.family }} · {{ plant.owner.id === user?.id ? 'Your plant' : `${plant.owner.name}'s plant` }}
        </p>
      </div>
    </li>
  </ul>
</template>
