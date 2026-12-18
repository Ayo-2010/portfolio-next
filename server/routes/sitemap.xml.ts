import { posts } from '~/data/posts'
import { projects } from '~/data/projects'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const base = String(config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')
  const now = new Date().toISOString()

  const entries: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    { loc: '/', lastmod: now, changefreq: 'monthly', priority: '1.0' },
    { loc: '/about', lastmod: now, changefreq: 'monthly', priority: '0.8' },
    { loc: '/experience', lastmod: now, changefreq: 'monthly', priority: '0.8' },
    { loc: '/work', lastmod: now, changefreq: 'weekly', priority: '0.9' },
    { loc: '/writing', lastmod: posts[0]?.date ?? now, changefreq: 'weekly', priority: '0.9' },
    { loc: '/contact', lastmod: now, changefreq: 'yearly', priority: '0.7' }
  ]

  for (const project of projects) {
    entries.push({
      loc: `/work/${project.slug}`,
      lastmod: now,
      changefreq: 'monthly',
      priority: '0.7'
    })
  }

  for (const post of posts) {
    entries.push({
      loc: `/writing/${post.slug}`,
      lastmod: new Date(post.date).toISOString(),
      changefreq: 'yearly',
      priority: '0.6'
    })
  }

  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${base}${entry.loc}`)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setResponseHeader(event, 'cache-control', 'public, max-age=3600')
  return xml
})
