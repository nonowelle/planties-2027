<script setup lang="ts">
const { loggedIn } = useUserSession()

useSeoMeta({
  description: 'Keep track of your plants, log their care, and see what other plant lovers are growing.',
})

const features = [
  {
    icon: 'i-lucide-leaf',
    title: 'Build your collection',
    text: 'Add each plant with its photos, family, purchase date and watering needs.',
  },
  {
    icon: 'i-lucide-droplet',
    title: 'Keep a care log',
    text: 'Write down waterings, repottings and changes so you know what each plant has had.',
  },
  {
    icon: 'i-lucide-users',
    title: 'See other plants',
    text: 'Browse what other members are growing and leave them a comment.',
  },
]
</script>

<template>
  <UContainer class="py-16 sm:py-24">
    <section class="max-w-2xl">
      <h1 class="text-4xl font-bold tracking-tight sm:text-6xl">
        Crazy about plants? <span class="text-primary">Planties</span> is for you.
      </h1>
      <p class="mt-6 text-lg text-muted">
        Start your collection today: an easy way to keep track of your plants' changes and needs.
      </p>
      <UButton
        :to="loggedIn ? '/collection' : '/login'"
        size="xl"
        class="mt-8"
        trailing-icon="i-lucide-arrow-right"
      >
        {{ loggedIn ? 'Go to my collection' : 'Get started' }}
      </UButton>
    </section>

    <section class="mt-20 grid gap-10 md:grid-cols-3">
      <div v-for="feature in features" :key="feature.title">
        <UIcon :name="feature.icon" class="size-8 text-primary" />
        <h2 class="mt-4 text-lg font-semibold">
          {{ feature.title }}
        </h2>
        <p class="mt-2 text-muted">
          {{ feature.text }}
        </p>
      </div>
    </section>
  </UContainer>
</template>
