interface SeoOptions {
  title: string
  description: string
  path: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
}

export function usePageSeo(options: SeoOptions) {
  const config = useRuntimeConfig()
  const base = String(config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')

  const absolute = (path: string) => {
    if (path.startsWith('http')) return path
    return `${base}${path.startsWith('/') ? path : `/${path}`}`
  }

  const url = absolute(options.path)
  const image = absolute(options.image ?? '/images/og-default.png')

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: url,
    ogType: options.type ?? 'website',
    ogImage: image,
    ogImageAlt: options.title,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image,
    ...(options.publishedTime ? { articlePublishedTime: options.publishedTime } : {})
  })

  useHead({
    link: [{ rel: 'canonical', href: url }]
  })
}
