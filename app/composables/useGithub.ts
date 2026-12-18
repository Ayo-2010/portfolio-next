export interface GithubRepo {
  name: string
  description: string | null
  url: string
  language: string | null
  stars: number
  updated: string
}

export interface GithubPayload {
  ok: boolean
  source: 'github' | 'unavailable'
  total: number
  repos: GithubRepo[]
  languages: string[]
}

/**
 * Repositories come from a cached server route so the client never talks to
 * GitHub directly and a rate limit cannot take the page down.
 */
export function useGithub() {
  const request = useFetch<GithubPayload>('/api/github', {
    key: 'github-repos',
    server: true,
    lazy: true,
    default: () => ({ ok: false, source: 'unavailable', total: 0, repos: [], languages: [] }),
    getCachedData(key, nuxtApp) {
      return nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
    }
  })

  const repos = computed(() => request.data.value?.repos ?? [])
  const languages = computed(() => request.data.value?.languages ?? [])
  const total = computed(() => request.data.value?.total ?? 0)
  const pending = computed(() => request.pending.value)
  const available = computed(() => Boolean(request.data.value?.ok))

  return { ...request, repos, languages, total, pending, available }
}
