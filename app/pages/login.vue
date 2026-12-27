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
  <UContainer class="flex justify-center py-24">
    <div class="w-full max-w-sm space-y-6 text-center">
      <UIcon name="i-lucide-sprout" class="size-12 text-primary" />
      <h1 class="text-3xl font-bold">
        Sign in to Planties
      </h1>
      <p class="text-muted">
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
      <UButton to="/auth/google" external block size="xl" icon="i-lucide-log-in">
        Continue with Google
      </UButton>
    </div>
  </UContainer>
</template>
