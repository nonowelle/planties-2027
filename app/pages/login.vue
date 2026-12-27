<script setup lang="ts">
definePageMeta({
  middleware: () => {
    if (useUserSession().loggedIn.value) return navigateTo('/collection')
  },
})
useSeoMeta({ title: 'Sign in' })

const failed = computed(() => Boolean(useRoute().query.error))
</script>

<template>
  <UContainer class="py-8 sm:py-12">
    <div class="grid overflow-hidden rounded-2xl bg-muted md:min-h-[34rem] md:grid-cols-2">
      <div class="flex flex-col justify-center gap-5 px-6 py-12 sm:px-12">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
          Sign in to Planties
        </h1>
        <p class="text-lg text-muted">
          New here? Signing in creates your account.
        </p>
        <UAlert
          v-if="failed"
          color="error"
          variant="subtle"
          icon="i-lucide-circle-alert"
          title="Sign-in didn't work"
          description="Please try again."
        />
        <UButton to="/auth/google" external size="xl" icon="i-lucide-log-in" class="mt-2 self-start px-6 py-3">
          Continue with Google
        </UButton>
      </div>
      <div class="flex h-64 items-end justify-center bg-tint-green md:h-auto" aria-hidden="true">
        <PlantArt family="Green plant" class="h-[88%] max-h-[30rem] w-full" />
      </div>
    </div>
  </UContainer>
</template>
