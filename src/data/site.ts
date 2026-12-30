/* One place for every fact the pages and the structured data both assert, so that a
 * page and the machine-readable description of it cannot disagree. */

export const SITE = {
  url: 'https://coworkdeck.dev',
  name: 'cowork-deck',
  tagline: 'Many coding agents, one conversation',
  /* Under 155 characters, so that a search result does not cut it. */
  description:
    'Free, open-source desktop app that runs Claude Code and Codex agents in parallel from one conversation. Follow and answer them from your phone, too.',
  /* The one sentence that names the product and its category. Used word for word
     wherever it fits: Anthropic has a product called Claude Cowork, and a name that
     close is only told apart by the same description each time. */
  oneLiner:
    'cowork-deck is a free, open-source desktop app that runs many Claude Code and Codex agents from one conversation.',
  repo: 'https://github.com/followLemmi/cowork-deck',
  releases: 'https://github.com/followLemmi/cowork-deck/releases',
  issues: 'https://github.com/followLemmi/cowork-deck/issues',
  license: 'MIT',
  licenseUrl: 'https://github.com/followLemmi/cowork-deck/blob/main/LICENSE',
  author: { name: 'followLemmi', url: 'https://github.com/followLemmi' },
} as const

export const doc = (path: string) => `${SITE.repo}/blob/main/${path}`

export const NAV = [
  { href: '/features/', label: 'Features' },
  { href: '/guides/', label: 'Guides' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/changelog/', label: 'Changelog' },
] as const

export const GUIDES = [
  {
    slug: 'claude-code-git-worktrees',
    title: 'Run Claude Code in parallel with git worktrees',
    summary: 'The commands, what to do about ports, databases and .env files, and where it gets tiring.',
  },
  {
    slug: 'compare',
    title: 'Ways to run several Claude Code agents',
    summary: 'Terminals, tmux, subagents, Remote Control and cowork-deck: what each is good at.',
  },
  {
    slug: 'own-servers',
    title: 'Run your own relay and sync server',
    summary: 'Free on Cloudflare, about five minutes, one command. For your phone and your other computers.',
  },
] as const
