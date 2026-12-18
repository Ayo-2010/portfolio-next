import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  components: [{ path: '~/components', pathPrefix: false }],

  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: 'esbuild'
    }
  },

  runtimeConfig: {
    resendApiKey: process.env.NUXT_RESEND_API_KEY ?? '',
    contactTo: process.env.NUXT_CONTACT_TO ?? 'ayoabdullah13@gmail.com',
    contactFrom: process.env.NUXT_CONTACT_FROM ?? 'Portfolio Contact <onboarding@resend.dev>',
    githubToken: process.env.NUXT_GITHUB_TOKEN ?? '',
    public: {
      siteUrl
    }
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Abdullah Abdulwahab — Frontend Developer',
      titleTemplate: '%s',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Abdullah Abdulwahab Ayomide is a frontend developer in Nigeria building thoughtful, accessible web experiences with Vue, Nuxt, React and TypeScript.'
        },
        { name: 'theme-color', content: '#FAFAFD', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0B0B14', media: '(prefers-color-scheme: dark)' },
        { name: 'author', content: 'Abdullah Abdulwahab Ayomide' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Abdullah Abdulwahab' },
        { property: 'og:title', content: 'Abdullah Abdulwahab — Frontend Developer' },
        {
          property: 'og:description',
          content:
            'Frontend developer focused on modern, responsive interfaces built with Vue, Nuxt, React and TypeScript.'
        },
        { property: 'og:url', content: siteUrl },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Abdullah Abdulwahab — Frontend Developer' },
        {
          name: 'twitter:description',
          content: 'Frontend developer building thoughtful digital experiences through clean code and purposeful design.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'alternate', type: 'application/rss+xml', title: 'Abdullah Abdulwahab — Writing', href: '/writing/rss.xml' },
        { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
        {
          rel: 'preload',
          href: '/fonts/geist-latin.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: ''
        }
      ],
      script: [
        {
          // Applies the stored theme before first paint so there is no flash.
          innerHTML:
            "(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='light'||s==='dark'?s:(d?'dark':'light');var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('has-motion');}}catch(e){}})();",
          tagPosition: 'head',
          type: 'text/javascript'
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Abdullah Abdulwahab Ayomide',
            jobTitle: 'Frontend Developer',
            url: siteUrl,
            email: 'mailto:ayoabdullah13@gmail.com',
            address: { '@type': 'PostalAddress', addressCountry: 'NG' },
            knowsAbout: ['Vue.js', 'Nuxt', 'React', 'TypeScript', 'Web Accessibility', 'Design Systems'],
            sameAs: ['https://github.com/Ayo-2010']
          })
        }
      ],
      noscript: [
        {
          innerHTML: '<style>[data-reveal]{opacity:1!important;transform:none!important}</style>'
        }
      ]
    }
  }
})
