<script setup lang="ts">
const props = defineProps<{ plantId: number }>()

const store = useCareLogStore()
const { error, refresh } = await useAsyncData(
  `care-${props.plantId}`,
  () => store.fetchEntries(props.plantId).then(() => true),
)
</script>

<template>
  <section aria-labelledby="care-log">
    <h2 id="care-log" class="text-2xl font-bold">
      Care log
    </h2>
    <p class="mt-1 text-sm text-muted">
      Only you can see this.
    </p>

    <LoadError v-if="error" title="We couldn't load the care log" class="mt-6" @retry="refresh()" />
    <template v-else>
      <MessageForm
        :schema="careFormSchema"
        label="New entry"
        placeholder="Watered, repotted, new leaf…"
        submit-label="Add entry"
        :save="store.addEntry"
        class="mt-6"
      />

      <ol v-if="store.entries.length" class="mt-8 divide-y divide-default border-y border-default">
        <li v-for="entry in store.entries" :key="entry.id" class="flex items-start gap-4 py-4">
          <div class="min-w-0 flex-1">
            <NuxtTime :datetime="entry.createdAt" locale="en" date-style="medium" time-style="short" class="text-sm text-muted" />
            <p class="mt-1 whitespace-pre-line wrap-break-word">
              {{ entry.body }}
            </p>
          </div>
          <ConfirmDelete
            title="Delete this entry?"
            description="This can't be undone."
            confirm-label="Delete entry"
            :remove="() => store.deleteEntry(entry.id)"
          >
            <UButton color="neutral" variant="ghost" icon="i-lucide-trash-2" aria-label="Delete entry" />
          </ConfirmDelete>
        </li>
      </ol>
      <p v-else class="mt-8 text-muted">
        No entries yet.
      </p>
    </template>
  </section>
</template>
