<script setup lang="ts">
// One text box and a button. Used by the care log and the comments.
const props = defineProps<{
  schema: typeof careFormSchema | typeof commentFormSchema
  label: string
  placeholder: string
  submitLabel: string
  save: (form: { body: string }) => Promise<void>
}>()

const state = reactive({ body: '' })
const failed = ref(false)

async function onSubmit(form: { body: string }) {
  failed.value = false
  try {
    await props.save(form)
    state.body = ''
  }
  catch {
    failed.value = true
  }
}
</script>

<template>
  <!-- Checked while typing only, for the reason given in PlantForm. -->
  <UForm
    :schema="schema"
    :state="state"
    :validate-on="['input']"
    :validate-on-input-delay="0"
    class="space-y-3"
    @submit="event => onSubmit(event.data)"
  >
    <UFormField :label="label" name="body" eager-validation>
      <UTextarea v-model="state.body" :rows="2" :placeholder="placeholder" class="w-full" />
    </UFormField>
    <p v-if="failed" role="alert" class="text-sm text-error">
      That wasn't saved. Please try again.
    </p>
    <UButton type="submit" loading-auto>
      {{ submitLabel }}
    </UButton>
  </UForm>
</template>
