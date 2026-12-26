<script setup lang="ts">
useHead({
  titleTemplate: title => title ? `${title} · Planties` : 'Planties',
})
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
