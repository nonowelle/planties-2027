<script setup lang="ts">
export interface PhotoChanges {
  added: File[]
  removed: number[]
}

const props = defineProps<{
  /** The plant to edit; leave out to add a new one. */
  plant?: PlantForm & Pick<PlantDetails, 'photos'>
  cancelTo: string
  save: (form: PlantForm, photos: PhotoChanges) => Promise<void>
}>()

const state = reactive<Partial<PlantForm>>({
  name: props.plant?.name ?? '',
  purchasedOn: props.plant?.purchasedOn ?? '',
  family: props.plant?.family,
  watering: props.plant?.watering ?? '',
  notes: props.plant?.notes ?? '',
})

const families = PLANT_FAMILIES.map(name => ({ label: name, value: name }))

const added = ref<File[]>([])
const removed = ref<number[]>([])

const failed = ref(false)

async function onSubmit(form: PlantForm) {
  failed.value = false
  try {
    await props.save(form, { added: added.value, removed: removed.value })
  }
  catch {
    failed.value = true
  }
}
</script>

<template>
  <!-- Fields are checked while typing, never on leaving them: a message appearing
       or clearing as you click the button would move it out from under the mouse. -->
  <UForm
    :schema="plantFormSchema"
    :state="state"
    :validate-on="['input']"
    :validate-on-input-delay="0"
    class="space-y-6"
    @submit="event => onSubmit(event.data)"
  >
    <UFormField label="Plant's name" name="name" required eager-validation>
      <UInput v-model="state.name" autofocus class="w-full" />
    </UFormField>
    <UFormField label="Date of purchase" name="purchasedOn" required eager-validation>
      <UInput v-model="state.purchasedOn" type="date" class="w-full" />
    </UFormField>
    <UFormField label="Family" name="family" required>
      <URadioGroup
        v-model="state.family"
        :items="families"
        variant="card"
        indicator="hidden"
        orientation="horizontal"
        :ui="{ fieldset: 'grid grid-cols-2 gap-3 sm:grid-cols-4', item: 'relative items-stretch overflow-hidden rounded-xl p-0 has-data-[state=checked]:ring-2 has-data-[state=checked]:ring-primary', container: 'absolute', wrapper: 'ms-0 w-full', label: 'block w-full text-center' }"
      >
        <template #label="{ item }">
          <span class="flex h-28 items-end justify-center" :class="familyTint(item.value)">
            <PlantArt :family="item.value" class="h-24" />
          </span>
          <span class="block py-2.5">{{ item.label }}</span>
        </template>
      </URadioGroup>
    </UFormField>
    <UFormField label="Watering" name="watering" required eager-validation>
      <UInput v-model="state.watering" placeholder="Every week" class="w-full" />
    </UFormField>
    <UFormField label="Notes" name="notes" eager-validation>
      <UTextarea v-model="state.notes" :rows="4" class="w-full" />
    </UFormField>

    <PhotoPicker v-model:added="added" v-model:removed="removed" :existing="plant?.photos ?? []" />

    <UAlert
      v-if="failed"
      color="error"
      variant="subtle"
      icon="i-lucide-circle-alert"
      title="We couldn't save your plant"
      description="Nothing you typed is lost. Please try again."
    />

    <div class="flex gap-3">
      <UButton type="submit" loading-auto>
        {{ plant ? 'Save changes' : 'Add plant' }}
      </UButton>
      <UButton :to="cancelTo" color="neutral" variant="ghost">
        Cancel
      </UButton>
    </div>
  </UForm>
</template>
