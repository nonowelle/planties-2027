<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  validate: route => /^\d+$/.test(String(route.params.id)),
})

const id = Number(useRoute().params.id)
const store = usePlantsStore()
const { error } = await useAsyncData(`plant-${id}`, () => store.fetchPlant(id).then(() => true))

if (error.value) {
  const notFound = error.value.status === 404
  throw createError({
    status: error.value.status ?? 500,
    message: notFound ? 'We couldn\'t find that plant.' : 'We couldn\'t load that plant.',
    fatal: true,
  })
}

const plant = computed(() => store.current)
useSeoMeta({ title: () => plant.value?.name })

// The date has no time zone, so format it in UTC to keep the same day everywhere.
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<template>
  <UContainer v-if="plant" class="py-12">
    <UButton to="/plants" color="neutral" variant="link" icon="i-lucide-arrow-left" class="px-0">
      All plants
    </UButton>

    <div class="mt-6 grid gap-10 md:grid-cols-2">
      <div class="aspect-4/5 overflow-hidden rounded-lg">
        <PlantPhoto :url="plant.photos[0]?.url" :name="plant.name" />
      </div>

      <div>
        <h1 class="text-4xl font-bold">
          {{ plant.name }}
        </h1>
        <p class="mt-2 text-muted">
          {{ plant.owner.name }}'s plant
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
      </div>
    </div>
  </UContainer>
</template>
