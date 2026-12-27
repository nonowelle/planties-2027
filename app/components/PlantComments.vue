<script setup lang="ts">
const props = defineProps<{ plantId: number }>()

const { user } = useUserSession()
const store = useCommentsStore()
const { error, refresh } = await useAsyncData(
  `comments-${props.plantId}`,
  () => store.fetchComments(props.plantId).then(() => true),
)
</script>

<template>
  <section aria-labelledby="comments">
    <h2 id="comments" class="text-2xl font-bold">
      Comments
    </h2>
    <p class="mt-1 text-sm text-muted">
      All members can see these.
    </p>

    <LoadError v-if="error" title="We couldn't load the comments" class="mt-6" @retry="refresh()" />
    <template v-else>
      <MessageForm
        :schema="commentFormSchema"
        label="New comment"
        placeholder="Say something nice…"
        submit-label="Add comment"
        :save="store.addComment"
        class="mt-6"
      />

      <ol v-if="store.comments.length" class="mt-8 divide-y divide-default border-y border-default">
        <li v-for="comment in store.comments" :key="comment.id" class="flex items-start gap-3 py-4">
          <UAvatar :src="comment.author.avatarUrl ?? undefined" :alt="comment.author.name" referrerpolicy="no-referrer" size="sm" />
          <div class="min-w-0 flex-1">
            <p class="text-sm">
              <span class="font-medium">{{ comment.author.name }}</span>
              <span class="text-muted"> · <NuxtTime :datetime="comment.createdAt" locale="en" date-style="medium" time-style="short" /></span>
            </p>
            <p class="mt-1 whitespace-pre-line wrap-break-word">
              {{ comment.body }}
            </p>
          </div>
          <ConfirmDelete
            v-if="comment.author.id === user?.id"
            title="Delete your comment?"
            description="This can't be undone."
            confirm-label="Delete comment"
            :remove="() => store.deleteComment(comment.id)"
          >
            <UButton color="neutral" variant="ghost" icon="i-lucide-trash-2" aria-label="Delete comment" />
          </ConfirmDelete>
        </li>
      </ol>
      <p v-else class="mt-8 text-muted">
        No comments yet.
      </p>
    </template>
  </section>
</template>
