<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const page = computed(() => {
  switch (props.error.status) {
    case 401: return { title: 'Please sign in again', text: 'You\'ve been signed out.' }
    case 403: return { title: 'This isn\'t your plant', text: 'You can only edit plants in your own collection.' }
    case 404: return { title: 'We couldn\'t find that page', text: 'It may have been deleted, or the link may be wrong.' }
    default: return { title: 'Something went wrong', text: 'It\'s not your fault. Please try again in a moment.' }
  }
})

useSeoMeta({ title: () => page.value.title })
</script>

<template>
  <UApp>
    <NuxtLayout>
      <UContainer class="py-24 text-center">
        <UIcon name="i-lucide-sprout" class="size-12 text-primary" />
        <h1 class="mt-6 text-3xl font-bold">
          {{ page.title }}
        </h1>
        <p class="mt-3 text-muted">
          {{ page.text }}
        </p>
        <!-- A full page load, so the session is checked again. -->
        <UButton v-if="error.status === 401" to="/login" external size="lg" class="mt-8">
          Sign in
        </UButton>
        <UButton v-else size="lg" class="mt-8" @click="clearError({ redirect: '/plants' })">
          See all plants
        </UButton>
      </UContainer>
    </NuxtLayout>
  </UApp>
</template>
