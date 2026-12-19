import { readdirSync } from 'node:fs'

const contentRoutes = [
  ['projects', 'projekty'],
].flatMap(([directory, route]) => readdirSync(new URL(`content/${directory}/`, import.meta.url))
  .filter(file => file.endsWith('.md'))
  .map(file => `/${route}/${file.slice(0, -3)}`))

export default defineNuxtConfig({
  extends: [
    '../../packages/base',
  ],
  modules: [
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxtjs/seo',
  ],
  css: ['~/assets/css/main.css'],
  icon: {
    clientBundle: {
      icons: [
        'lucide:arrow-left',
        'lucide:arrow-right',
        'lucide:arrow-up-right',
        'lucide:accessibility',
        'lucide:blocks',
        'lucide:building-2',
        'lucide:check',
        'lucide:chevron-down',
        'lucide:chevron-up',
        'lucide:file-text',
        'lucide:globe',
        'lucide:handshake',
        'lucide:heart-handshake',
        'lucide:image',
        'lucide:mail',
        'lucide:menu',
        'lucide:map-pin',
        'lucide:megaphone',
        'lucide:message-square',
        'lucide:shield-check',
        'lucide:timer',
        'lucide:users',
        'lucide:wrench',
        'lucide:x',
        'simple-icons:bluesky',
        'simple-icons:discord',
        'simple-icons:facebook',
        'simple-icons:github',
        'simple-icons:instagram',
        'simple-icons:linkedin',
        'simple-icons:tiktok',
        'simple-icons:x',
      ],
    },
  },
  devServer: {
    port: 3001,
  },
  routeRules: {
    '/statut': { redirect: { to: '/dokumenty#statut', statusCode: 301 } },
    '/standardy-ochrony-maloletnich': { redirect: { to: '/dokumenty#standardy-ochrony-maloletnich', statusCode: 301 } },
    '/polityka-prywatnosci': { redirect: { to: '/dokumenty#polityka-prywatnosci', statusCode: 301 } },
    '/aktualnosci': { redirect: { to: '/projekty', statusCode: 301 } },
  },
  nitro: {
    externals: {
      inline: ['unhead'],
    },
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/o-nas',
        '/projekty',
        '/dokumenty',
        ...contentRoutes,
      ],
    },
  },
  sitemap: {
    zeroRuntime: true,
  },
  // https://nuxtseo.com/docs/schema-org/getting-started/introduction
  schemaOrg: {
    identity: {
      'type': 'Organization',
      '@type': 'NGO',
      'name': 'Zerya Foundation',
      'alternateName': 'Fundacja Zerya',
      'legalName': 'Fundacja Zerya',
      'description': 'Fundacja Zerya jest organizacją non-profit zajmującą się organizacją wydarzeń i inicjatyw edukacyjnych w zakresie IT i technologii w formie rywalizacji i praktyki.',
      'disambiguatingDescription': 'Fundacja Zerya to krakowska organizacja pozarządowa, która organizuje wydarzenia technologiczne, edukacyjne i gamingowe tworzone przez młodych ludzi dla młodych, m.in. Hack4Krak.',
      'url': 'https://foundation.zerya.dev',
      'logo': 'https://foundation.zerya.dev/img/logo.png',
      'email': 'kontakt@foundation.zerya.dev',
      'foundingDate': '2026-07-29',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'ul. Janusza Meissnera 4/78',
        'postalCode': '31-457',
        'addressLocality': 'Kraków',
        'addressRegion': 'małopolskie',
        'addressCountry': 'PL',
      },
      'identifier': [
        { '@type': 'PropertyValue', 'propertyID': 'KRS', 'value': '0001257372' },
        { '@type': 'PropertyValue', 'propertyID': 'REGON', 'value': '545354397' },
      ],
      'taxID': '9452333696',
      'knowsAbout': ['hackathony', 'CTF', 'cyberbezpieczeństwo', 'programowanie', 'edukacja informatyczna'],
      'parentOrganization': {
        '@type': 'Organization',
        '@id': 'https://zerya.dev/#identity',
        'name': 'Zerya',
        'url': 'https://zerya.dev',
      },
      'sameAs': [
        'https://www.linkedin.com/company/zeryafoundation',
        'https://www.instagram.com/zerya.foundation/',
        'https://www.facebook.com/people/Fundacja-Zerya/61573226541589/',
        'https://www.tiktok.com/@zerya.foundation',
        'https://github.com/Zerya-Foundation',
      ],
    },
  },
  app: {
    head: {
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      ],
    },
  },
  compatibilityDate: '2026-10-14',

  future: {
    compatibilityVersion: 5,
  },
  typescript: {
    typeCheck: true,
  },
  // https://nuxtseo.com/docs/site-config/guides/setting-site-config
  site: {
    url: 'https://foundation.zerya.dev',
    name: 'Zerya Foundation',
    alternateName: 'Fundacja Zerya',
    description: 'Zerya Foundation jest organizacją non-profit zajmującą się organizacją wydarzeń i inicjatyw edukacyjnych w zakresie IT i technologii w formie rywalizacji i praktyki.',
    defaultLocale: 'pl',
  },
  colorMode: {
    preference: 'light',
    storageKey: 'nuxt-color-mode-forced',
  },
})
