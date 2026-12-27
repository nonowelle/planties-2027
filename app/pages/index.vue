<script setup lang="ts">
const { loggedIn } = useUserSession()

useSeoMeta({
  description: 'Keep track of your plants, log their care, and see what other plant lovers are growing.',
})

const panes = [
  { family: 'Green plant', seed: 0 },
  { family: 'Cacti', seed: 1 },
  { family: 'Flower', seed: 2 },
  { family: 'Palm', seed: 3 },
] as const
</script>

<template>
  <!-- The footer follows the last coloured section, so no gap is needed. -->
  <div class="-mb-16">
    <section class="grid bg-leaf-950 lg:min-h-[36rem] lg:grid-cols-2">
      <div class="flex flex-col items-start justify-center px-4 py-14 sm:px-6 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
        <h1 class="text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl xl:text-7xl">
          Crazy about plants? Planties is for you.
        </h1>
        <p class="mt-6 max-w-md text-lg text-leaf-100">
          Start your collection today: an easy way to keep track of your plants' changes and needs.
        </p>
        <UButton
          :to="loggedIn ? '/collection' : '/login'"
          size="xl"
          class="mt-8 bg-leaf-300 px-6 py-3 text-leaf-950 hover:bg-leaf-200 active:bg-leaf-200 focus-visible:outline-leaf-300"
          trailing-icon="i-lucide-arrow-right"
        >
          {{ loggedIn ? 'Go to my collection' : 'Get started' }}
        </UButton>
      </div>
      <div class="grid h-64 grid-cols-4 sm:h-96 lg:h-auto lg:grid-cols-2" aria-hidden="true">
        <div v-for="pane in panes" :key="pane.family" class="relative overflow-hidden" :class="familyTint(pane.family)">
          <PlantArt :family="pane.family" :seed="pane.seed" class="absolute inset-x-0 bottom-0 h-[88%] w-full" />
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-24">
      <UContainer class="grid gap-12 md:grid-cols-3 md:gap-8">
        <div class="flex flex-col">
          <h2 class="text-2xl font-bold">
            Build your collection
          </h2>
          <p class="mt-2 mb-6 text-muted">
            Add each plant with its photos, family, purchase date and watering needs.
          </p>
          <div class="mt-auto grid h-52 grid-cols-3 gap-3" aria-hidden="true">
            <div v-for="pane in panes.slice(1)" :key="pane.family" class="flex items-end overflow-hidden rounded-xl" :class="familyTint(pane.family)">
              <PlantArt :family="pane.family" :seed="pane.seed + 1" class="h-4/5 w-full" />
            </div>
          </div>
        </div>
        <div class="flex flex-col">
          <h2 class="text-2xl font-bold">
            Keep a care log
          </h2>
          <p class="mt-2 mb-6 text-muted">
            Write down waterings, repottings and changes so you know what each plant has had.
          </p>
          <ul class="mt-auto flex h-52 flex-col justify-center gap-4 rounded-xl bg-tint-palm px-6 text-highlighted" aria-hidden="true">
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-droplet" class="size-6 shrink-0" /> Watered
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-shovel" class="size-6 shrink-0" /> Repotted in a larger pot
            </li>
            <li class="flex items-center gap-3">
              <UIcon name="i-lucide-leaf" class="size-6 shrink-0" /> New leaf
            </li>
          </ul>
        </div>
        <div class="flex flex-col">
          <h2 class="text-2xl font-bold">
            See other plants
          </h2>
          <p class="mt-2 mb-6 text-muted">
            Browse what other members are growing and leave them a comment.
          </p>
          <div class="relative mt-auto h-52 overflow-hidden rounded-xl bg-tint-flower" aria-hidden="true">
            <PlantArt family="Flower" :seed="1" class="absolute -right-6 bottom-0 h-[92%]" />
            <p class="absolute left-5 top-6 rounded-2xl rounded-bl-none bg-default px-4 py-2.5 font-medium text-highlighted">
              So pretty!
            </p>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
