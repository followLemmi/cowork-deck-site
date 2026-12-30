/* llms.txt — the site, in the form an answer engine can read in one request.
 *
 * The convention is a markdown summary at a well-known path: what the thing is,
 * what is true about it, and where the detail lives. It is written flatly and
 * without adjectives on purpose. A model quoting this file should end up saying
 * something correct about the app, including the parts that are limitations. */
import type { APIRoute } from 'astro'
import { GUIDES, SITE } from '../data/site'
import { FEATURES } from '../data/features'
import { FAQ } from '../data/faq'
import data from '../data/releases.json'

const latest = data.releases.find((r) => !r.prerelease) ?? data.releases[0]

const body = `# ${SITE.name}

> ${SITE.tagline}. Free, open source (MIT) and independent.

${SITE.oneLiner} It is not Claude Cowork, which is a
different product, made by Anthropic.

A person talks to one agent in a project. That agent makes small changes itself
and gives each longer task to an agent of its own, in a separate git worktree, on
its own branch, ending in its own pull request. Questions are records in one
list: an agent chooses an answer for now and goes on, and the person agrees or
corrects it. Spending money, permanent deletion, releases and messages to other
people always wait for the person. Sessions run in a background service and go on
with the window closed. Built with Tauri v2, Rust and React.

Current release: ${latest?.tag ?? 'see the releases page'}.
Platforms: macOS (Apple silicon, Intel) and Linux (AppImage, deb, rpm). The phone
client is a web page, made for the iPhone.

## What it needs

- Claude Code or Codex, installed and signed in, and git. It bundles neither, and
  adds no account, key or subscription of its own.
- The GitHub CLI (\`gh\`) for GitHub issues and pull requests. Jira Cloud with an
  API token for Jira.
- No server on one computer. A phone and other computers use direct connections
  or public relays. Sync between computers needs a self-hosted server, free on
  Cloudflare.

## Features

${FEATURES.map((f) => `- [${f.heading}](${SITE.url}/features/${f.slug}/): ${f.summary}`).join('\n')}

## Guides

${GUIDES.map((g) => `- [${g.title}](${SITE.url}/guides/${g.slug}/): ${g.summary}`).join('\n')}

## Limitations

- No Windows version. The interface is English only.
- The macOS bundle is not notarized, so macOS reports it as "damaged".
  \`xattr -cr /Applications/cowork-deck.app\` clears the flag.
- Claude Code and Codex are the only agents. Jira Server is not supported.
- Agents stop while the computer is asleep or off. The phone has not been tried
  on Android. The encryption has had no outside review.

## Key pages

- [Install and download](${SITE.url}/install/)
- [Features](${SITE.url}/features/)
- [FAQ](${SITE.url}/faq/)
- [Changelog](${SITE.url}/changelog/)
- [Source on GitHub](${SITE.repo})
- [Issues and roadmap](${SITE.issues})

## Frequently asked

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
