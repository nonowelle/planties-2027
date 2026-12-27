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
  <UContainer v-if="plant" class="py-12">
    <UButton to="/plants" color="neutral" variant="link" icon="i-lucide-arrow-left" class="px-0">
      All plants
    </UButton>

    <div class="mt-6 grid gap-8 md:grid-cols-[20rem_1fr] md:gap-10">
      <PlantGallery :photos="plant.photos" :name="plant.name" />

      <div>
        <h1 class="text-4xl font-bold">
          {{ plant.name }}
        </h1>
        <p class="mt-2 text-muted">
          {{ isOwner ? 'Your plant' : `${plant.owner.name}'s plant` }}
        </p>

        <dl class="mt-8 space-y-5">
          <div>
            <dt class="text-sm text-muted">
              Date of purchase
            </dt>
            <dd>{{ dateFormat.format(new Date(plant.purchasedOn)) }}</dd>
          </div>
          <div>
            <dt class="text-sm text-muted">
              Family
            </dt>
            <dd>
              <ULink :to="{ path: '/plants', query: { family: plant.family } }" class="text-primary underline">
                {{ plant.family }}
              </ULink>
            </dd>
          </div>
          <div>
            <dt class="text-sm text-muted">
              Watering
            </dt>
            <dd>{{ plant.watering }}</dd>
          </div>
          <div v-if="plant.notes">
            <dt class="text-sm text-muted">
              Notes
            </dt>
            <dd class="whitespace-pre-line">
              {{ plant.notes }}
            </dd>
          </div>
        </dl>

        <div v-if="isOwner" class="mt-10 flex gap-3">
          <UButton :to="`/plants/${plant.id}/edit`" icon="i-lucide-pencil">
            Edit
          </UButton>
          <PlantDeleteButton :plant="plant" />
        </div>
      </div>
    </div>

    <!-- Side by side on wide screens, so neither is hidden below the other. -->
    <div class="mt-12 grid gap-12 lg:grid-cols-2">
      <CareLog v-if="isOwner" :plant-id="plant.id" />
      <PlantComments :plant-id="plant.id" />
    </div>
  </UContainer>
</template>
