<script setup lang="ts">
const { loggedIn, user, clear } = useUserSession()

const links = [
  { label: 'My collection', to: '/collection' },
  { label: 'All plants', to: '/plants' },
  { label: 'Add a plant', to: '/plants/new' },
]

async function signOut() {
  await clear()
  await navigateTo('/')
}

const userMenu = computed(() => [
  [{ label: user.value?.name, type: 'label' as const }],
  links.map(link => ({ ...link, class: 'sm:hidden' })),
  [{ label: 'Sign out', icon: 'i-lucide-log-out', onSelect: signOut }],
])
</script>

<template>
  <header class="border-b border-default">
    <UContainer class="flex h-16 items-center gap-6">
      <NuxtLink to="/" class="flex items-center gap-2 text-lg font-semibold">
        <UIcon name="i-lucide-sprout" class="size-6 text-primary" />
        Planties
      </NuxtLink>

      <nav v-if="loggedIn" class="hidden gap-1 sm:flex" aria-label="Main">
        <UButton
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          color="neutral"
          variant="ghost"
          active-color="primary"
        >
          {{ link.label }}
        </UButton>
      </nav>

      <div class="ml-auto flex items-center gap-2">
        <UColorModeButton />
        <UDropdownMenu v-if="loggedIn" :items="userMenu">
          <UButton color="neutral" variant="ghost" aria-label="Account menu" class="rounded-full p-1">
            <UAvatar :src="user?.avatarUrl ?? undefined" :alt="user?.name" referrerpolicy="no-referrer" size="sm" />
          </UButton>
        </UDropdownMenu>
        <UButton v-else to="/login">
          Sign in
        </UButton>
      </div>
    </UContainer>
  </header>
</template>
