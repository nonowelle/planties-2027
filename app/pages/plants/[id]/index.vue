<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  validate: route => /^\d+$/.test(String(route.params.id)),
})

const { plant, isOwner } = await usePlantPage()
useSeoMeta({ title: () => plant.value?.name })

// The date has no time zone, so format it in UTC to keep the same day everywhere.
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<template>
  <UContainer v-if="plant" class="py-8">
    <UButton to="/plants" color="neutral" variant="link" icon="i-lucide-arrow-left" class="px-0">
      All plants
    </UButton>

    <div class="mt-4 grid gap-8 rounded-2xl p-4 text-highlighted sm:p-8 md:grid-cols-[20rem_1fr] md:gap-12" :class="familyTint(plant.family)">
      <PlantGallery :plant="plant" />

      <div class="flex min-w-0 flex-col">
        <h1 class="text-4xl font-bold leading-none tracking-tight wrap-break-word sm:text-6xl">
          {{ plant.name }}
        </h1>
        <p class="mt-3 text-lg">
          {{ isOwner ? 'Your plant' : `${plant.owner.name}'s plant` }}
        </p>

        <dl class="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <dt class="flex items-center gap-2 text-sm">
              <UIcon name="i-lucide-droplet" class="size-4" /> Watering
            </dt>
            <dd class="mt-1 font-display text-2xl font-semibold wrap-break-word">
              {{ plant.watering }}
            </dd>
          </div>
          <div>
            <dt class="text-sm">
              Date of purchase
            </dt>
            <dd class="mt-1 font-semibold">
              {{ dateFormat.format(new Date(plant.purchasedOn)) }}
            </dd>
          </div>
          <div>
            <dt class="text-sm">
              Family
            </dt>
            <dd class="mt-1">
              <NuxtLink :to="{ path: '/plants', query: { family: plant.family } }" class="font-semibold underline underline-offset-4">
                {{ plant.family }}
              </NuxtLink>
            </dd>
          </div>
          <div v-if="plant.notes" class="sm:col-span-2">
            <dt class="text-sm">
              Notes
            </dt>
            <dd class="mt-1 max-w-prose whitespace-pre-line wrap-break-word">
              {{ plant.notes }}
            </dd>
          </div>
        </dl>

        <div v-if="isOwner" class="mt-auto flex gap-3 pt-10">
          <UButton :to="`/plants/${plant.id}/edit`" icon="i-lucide-pencil" color="neutral">
            Edit
          </UButton>
          <PlantDeleteButton :plant="plant" />
        </div>
      </div>
    </div>

    <!-- Side by side on wide screens, so neither is hidden below the other. -->
    <div class="mt-14 grid gap-14 lg:grid-cols-2">
      <CareLog v-if="isOwner" :plant-id="plant.id" />
      <PlantComments :plant-id="plant.id" />
    </div>
  </UContainer>
</template>
