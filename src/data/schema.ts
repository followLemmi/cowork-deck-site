/* Structured data, built from `site.ts` rather than written out by hand.
 *
 * What each node is for, since none of them are decorative:
 *   SoftwareApplication  — the one that can produce a rich result for a
 *                          downloadable app: name, platforms, price, licence.
 *   WebSite              — declares the site as a single entity so Google
 *                          attributes every page to it.
 *   BreadcrumbList       — the trail Google prints under a result instead of
 *                          the raw URL.
 *   FAQPage              — question-and-answer results, and the node that AI
 *                          answer engines lift from most readily.
 */
import { SITE } from './site'
import { FEATURES } from './features'
import releases from './releases.json'

/* The newest stable release, for `softwareVersion` and `dateModified`. Answer
   engines and rich results both discount a page that will not say how current
   it is, and a hand-written version here would go stale on the next tag. */
const latest =
  releases.releases.find((r) => !r.prerelease) ?? releases.releases[0]

export const person = {
  '@type': 'Person',
  name: SITE.author.name,
  url: SITE.author.url,
}

export const softwareApplication = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': `${SITE.url}/#app`,
  name: SITE.name,
  /* Every spelling a person might type or hear. One slot, machine-readable,
     consumed as identity rather than as prose — which is what makes it the
     right place for the variants and the wrong place for an explanation. */
  alternateName: ['cowork deck', 'coworkdeck', 'cowork-deck app'],
  /* The assertion that has to travel with the name, because the name collides
     with Anthropic's own product. Google's result for "cowork deck" is
     claude.com with "polished deck" in bold: Claude Cowork produces decks, so
     the collision is semantic and not merely a similar spelling. This property
     exists for exactly this case. */
  disambiguatingDescription:
    'cowork-deck is an independent, MIT-licensed desktop application that runs Claude Code and Codex agents from one conversation. It is not Claude Cowork, not a product of Anthropic or OpenAI, and not affiliated with either.',
  /* Identifiers that already resolve to this project. For a name with no
     established prior, anchoring to stable URLs is the only thing that makes
     the string resolvable at all. */
  sameAs: [
    SITE.repo,
    SITE.author.url,
    SITE.releases,
  ],
  applicationCategory: 'DeveloperApplication',
  applicationSubCategory: 'Orchestrator for AI coding agents',
  operatingSystem: 'macOS, Linux',
  description: SITE.description,
  url: SITE.url,
  downloadUrl: SITE.releases,
  installUrl: `${SITE.url}/install/`,
  softwareHelp: `${SITE.url}/faq/`,
  releaseNotes: `${SITE.url}/changelog/`,
  license: SITE.licenseUrl,
  softwareVersion: latest?.tag?.replace(/^v/, ''),
  dateModified: latest?.publishedAt,
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  author: person,
  maintainer: person,
  screenshot: ['session', 'overview', 'work'].map((n) => `${SITE.url}/img/${n}-light.webp`),
  featureList: FEATURES.map((f) => `${f.title}: ${f.summary}`),
  softwareRequirements: 'Claude Code or Codex, git, and the GitHub CLI for GitHub features',
  programmingLanguage: ['Rust', 'TypeScript'],
}

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: 'en',
  publisher: person,
}

export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: step.name,
      item: new URL(step.path, SITE.url).href,
    })),
  }
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function techArticle(opts: {
  headline: string
  description: string
  path: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: opts.headline,
    description: opts.description,
    url: new URL(opts.path, SITE.url).href,
    image: opts.image ? new URL(opts.image, SITE.url).href : undefined,
    author: person,
    publisher: person,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#app` },
  }
}
