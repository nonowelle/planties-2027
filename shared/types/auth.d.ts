declare module '#auth-utils' {
  // Sent to the browser, so keep private details such as the email out.
  interface User {
    id: number
    name: string
    avatarUrl: string | null
  }
}

export {}
