/** The comments on the plant being viewed. */
export const useCommentsStore = defineStore('comments', () => {
  const request = useRequestFetch()

  const plantId = ref<number | null>(null)
  const comments = ref<PlantComment[]>([])

  async function fetchComments(id: number) {
    // Never show one plant's comments on another plant's page.
    if (plantId.value !== id) comments.value = []
    plantId.value = id
    comments.value = await request<PlantComment[]>(`/api/plants/${id}/comments`)
  }

  async function addComment(form: CommentForm) {
    const comment = await $fetch<PlantComment>(`/api/plants/${plantId.value}/comments`, { method: 'POST', body: form })
    comments.value = [comment, ...comments.value]
  }

  async function deleteComment(id: number) {
    await $fetch(`/api/plants/${plantId.value}/comments/${id}`, { method: 'DELETE' })
    comments.value = comments.value.filter(comment => comment.id !== id)
  }

  return { plantId, comments, fetchComments, addComment, deleteComment }
})
