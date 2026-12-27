<script setup lang="ts">
const props = defineProps<{ plantId: number }>()

const store = useCareLogStore()
const { error, refresh } = await useAsyncData(
  `care-${props.plantId}`,
  () => store.fetchEntries(props.plantId).then(() => true),
)

const state = reactive({ body: '' })
const failed = ref(false)

async function add(form: CareForm) {
  failed.value = false
  try {
    await store.addEntry(form)
    state.body = ''
  }
  catch {
    failed.value = true
  }
}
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
      <!-- Checked while typing only, for the reason given in PlantForm. -->
      <UForm
        :schema="careFormSchema"
        :state="state"
        :validate-on="['input']"
        :validate-on-input-delay="0"
        class="mt-6 space-y-3"
        @submit="event => add(event.data)"
      >
        <UFormField label="New entry" name="body" eager-validation>
          <UTextarea v-model="state.body" :rows="2" placeholder="Watered, repotted, new leaf…" class="w-full" />
        </UFormField>
        <p v-if="failed" role="alert" class="text-sm text-error">
          We couldn't save your entry. Please try again.
        </p>
        <UButton type="submit" loading-auto>
          Add entry
        </UButton>
      </UForm>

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
