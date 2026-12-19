import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightLinksValidator from 'starlight-links-validator'
import { API_MOUNT, API_PATH, BASE, BASE_PATH, PLAYGROUND_MOUNT, PLAYGROUND_PATH, SITE_ORIGIN } from '../site.config.mjs'

// Playground links used to be the site root with ?set= and ?example= query
// parameters. The docs own the root now, so a bookmarked example is forwarded
// to the playground with its query string intact.
const playgroundForward = `(function(){var p=location.pathname;if((p===${JSON.stringify(BASE)}||p===${JSON.stringify(BASE_PATH)})&&/[?&](set|example|framework|language)=/.test(location.search)){location.replace(${JSON.stringify(PLAYGROUND_PATH)}+location.search+location.hash)}})()`

const analytics = `(function(){if(location.hostname!=='texaryn.github.io')return;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config','G-TH8GG8HPH6');var script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=G-TH8GG8HPH6';document.head.appendChild(script)})()`

export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'AJSF',
      description: 'Angular JSON Schema Form: build Angular 22 forms from JSON Schema with Material, PrimeNG, Bootstrap or plain HTML.',
      logo: { src: './src/assets/ajsf-mark.svg' },
      favicon: '/favicon.ico',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/texaryn/ajsf' }],
      editLink: { baseUrl: 'https://github.com/texaryn/ajsf/edit/main/website/' },
      head: [
        { tag: 'script', content: playgroundForward },
        { tag: 'script', content: analytics },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Introduction', slug: 'index' },
            { slug: 'guides/installation' },
            { slug: 'guides/versions' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { slug: 'guides/usage' },
            { slug: 'guides/inputs-and-outputs' },
            { slug: 'guides/options' },
            { slug: 'guides/json-schema' },
            { slug: 'guides/validation-messages' },
            { slug: 'guides/widgets' },
            { slug: 'guides/frameworks' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Playground', link: `/${PLAYGROUND_MOUNT}/`, attrs: { target: '_self' } },
            { label: 'API reference', link: `/${API_MOUNT}/`, attrs: { target: '_self' } },
            { slug: 'reference/repository' },
            { slug: 'reference/used-by' },
          ],
        },
      ],
      plugins: [
        starlightLinksValidator({
          exclude: [`${PLAYGROUND_PATH}**`, PLAYGROUND_PATH, `${API_PATH}**`, API_PATH],
        }),
      ],
    }),
  ],
})
