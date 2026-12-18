interface GithubRepo {
  name: string
  description: string | null
  url: string
  language: string | null
  stars: number
  updated: string
  fork: boolean
}

interface GithubPayload {
  ok: boolean
  source: 'github' | 'unavailable'
  total: number
  repos: GithubRepo[]
  languages: string[]
  fetchedAt?: string
}

interface GithubUserRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  updated_at: string
  fork: boolean
  archived: boolean
}

const USERNAME = 'Ayo-2010'
const TTL_MS = 30 * 60 * 1000

let cache: { payload: GithubPayload; expiresAt: number } | null = null
let inFlight: Promise<GithubPayload> | null = null

const unavailable: GithubPayload = {
  ok: false,
  source: 'unavailable',
  total: 0,
  repos: [],
  languages: []
}

async function loadRepos(token: string): Promise<GithubPayload> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'abdullah-portfolio'
  }
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated&type=owner`,
    { headers }
  )

  if (!response.ok) {
    throw new Error(`GitHub responded ${response.status}`)
  }

  const raw = (await response.json()) as GithubUserRepo[]

  const repos = raw
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updated: repo.updated_at,
      fork: repo.fork
    }))
    .sort((a, b) => {
      if (b.stars !== a.stars) return b.stars - a.stars
      return new Date(b.updated).getTime() - new Date(a.updated).getTime()
    })
    .slice(0, 12)

  const languages = [...new Set(repos.map((repo) => repo.language).filter((value): value is string => Boolean(value)))]

  return {
    ok: true,
    source: 'github',
    total: repos.length,
    repos,
    languages,
    fetchedAt: new Date().toISOString()
  }
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const token = String(config.githubToken || '')

  setResponseHeader(event, 'cache-control', 'public, max-age=900, stale-while-revalidate=86400')

  if (cache && cache.expiresAt > Date.now()) {
    return cache.payload
  }

  if (!inFlight) {
    inFlight = loadRepos(token)
      .then((payload) => {
        cache = { payload, expiresAt: Date.now() + TTL_MS }
        return payload
      })
      .catch((error) => {
        console.error('[github] request failed', error instanceof Error ? error.message : error)
        // Serve stale data if it exists; otherwise degrade honestly.
        return cache?.payload ?? unavailable
      })
      .finally(() => {
        inFlight = null
      })
  }

  return inFlight
})
