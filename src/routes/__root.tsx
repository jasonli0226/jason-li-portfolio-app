import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { ViewModeProvider, useViewMode } from '../context/ViewModeContext'

import appCss from '../styles.css?url'

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark')?stored:'dark';var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(mode);root.setAttribute('data-theme',mode);root.style.colorScheme=mode;}catch(e){document.documentElement.classList.add('dark');}})();`

const SITE_URL = 'https://jasonli0226.github.io/jason-li-portfolio-app/'
const OG_IMAGE_URL = `${SITE_URL}og-image.png`
const OG_IMAGE_ALT = 'Jason Li — AI & Data Architect | Senior Data Scientist'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Jason Li – AI & Data Architect | Senior Data Scientist' },
      {
        name: 'description',
        content:
          'Jason Li is an AI & Data Architect with 10+ years designing scalable GenAI and AI/ML data architectures, Agentic AI systems, and MLOps on AWS.',
      },
      { property: 'og:title', content: 'Jason Li – AI & Data Architect' },
      {
        property: 'og:description',
        content:
          'Portfolio of Jason Li — Agentic AI, LLM integration, multi-modal pipelines, and enterprise MLOps.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: OG_IMAGE_URL },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: OG_IMAGE_ALT },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: OG_IMAGE_URL },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'canonical', href: SITE_URL },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: `${import.meta.env.BASE_URL}favicon.svg`,
      },
      {
        rel: 'icon',
        sizes: '32x32',
        href: `${import.meta.env.BASE_URL}favicon.ico`,
      },
      {
        rel: 'apple-touch-icon',
        href: `${import.meta.env.BASE_URL}logo192.png`,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function AppShell({ children }: { children: React.ReactNode }) {
  const { viewMode } = useViewMode()

  if (viewMode === '3d') {
    return <>{children}</>
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        <ViewModeProvider>
          <AppShell>{children}</AppShell>
        </ViewModeProvider>
        <Scripts />
      </body>
    </html>
  )
}
