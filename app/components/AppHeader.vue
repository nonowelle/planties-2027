<script setup lang="ts">
const { loggedIn, user, clear } = useUserSession()

const links = [
  { label: 'My collection', to: '/collection', icon: 'i-lucide-leaf' },
  { label: 'All plants', to: '/plants', icon: 'i-lucide-users' },
  { label: 'Add a plant', to: '/plants/new', icon: 'i-lucide-plus' },
]

async function signOut() {
  await clear()
  await navigateTo('/')
}

const userMenu = computed(() => [
  [{ label: user.value?.name, type: 'label' as const }],
  [{ label: 'Sign out', icon: 'i-lucide-log-out', onSelect: signOut }],
])
</script>

<template>
  <header class="sticky top-0 z-40 bg-default">
    <UContainer class="flex h-16 items-center gap-6">
      <NuxtLink to="/" class="flex items-center gap-2 font-display text-2xl font-bold text-highlighted">
        <UIcon name="i-lucide-sprout" class="size-7 text-primary" />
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
          active-variant="soft"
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

        <!-- Small screens: the links from the bar above, behind a hamburger button. -->
        <UDropdownMenu v-if="loggedIn" :items="links" size="xl" :content="{ align: 'end' }" :ui="{ content: 'w-56 sm:hidden' }">
          <UButton color="neutral" variant="ghost" size="xl" icon="i-lucide-menu" aria-label="Menu" class="sm:hidden" />
        </UDropdownMenu>
      </div>
    </UContainer>
  </header>
</template>
