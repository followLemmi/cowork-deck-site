/* The FAQ: prose on /faq/ and a FAQPage node in its head. Each answer stands alone
 * and names its subject, because search results and answer engines lift it out.
 * `a` is plain text; `html` is there where the page needs a link or code. */

export type QA = { q: string; a: string; html?: string; group: string }

const repo = 'https://github.com/followLemmi/cowork-deck'

export const FAQ: QA[] = [
  {
    group: 'What it is',
    q: 'What is cowork-deck?',
    a: 'cowork-deck is a free, open-source desktop app that runs many Claude Code and Codex agents from one conversation. You tell one agent what you want done, it splits the work between agents that each have a git worktree and a branch, and it brings you finished pull requests and the questions it has.',
  },
  {
    group: 'What it is',
    q: 'Is cowork-deck made by Anthropic? Is it Claude Cowork?',
    a: 'No. cowork-deck is an independent open-source project, not affiliated with Anthropic or OpenAI. Claude Cowork is a product of Anthropic and a different thing. cowork-deck drives the Claude Code or Codex you already have installed.',
  },
  {
    group: 'What it is',
    q: 'Is cowork-deck free?',
    a: 'Yes. cowork-deck is MIT-licensed, and there is no paid plan, no account and no hosted service. You pay for the model through your own Claude or OpenAI plan, as you would in a terminal.',
  },
  {
    group: 'What it is',
    q: 'Which agents does cowork-deck support?',
    a: 'Claude Code and Codex. Which model leads a session, which writes code and which only gathers facts is yours to choose, and an agent can be pointed at another model server that speaks the same protocol.',
  },
  {
    group: 'Installing it',
    q: 'What do I need to run cowork-deck?',
    a: 'macOS or Linux, git, and Claude Code or Codex, installed and signed in. The GitHub CLI (gh) is needed for GitHub issues and pull requests. cowork-deck bundles none of them.',
    html: 'macOS or Linux, git, and Claude Code or Codex, installed and signed in. The GitHub CLI (<code>gh</code>) is needed for GitHub issues and pull requests. cowork-deck bundles none of them.',
  },
  {
    group: 'Installing it',
    q: 'Does cowork-deck run on Windows?',
    a: 'No. cowork-deck runs on macOS and Linux, and no Windows build is planned.',
  },
  {
    group: 'Installing it',
    q: 'macOS says cowork-deck is damaged and can’t be opened. Is it?',
    a: 'No. cowork-deck is not notarized, because there is no paid Apple Developer account behind it, and macOS words that as “damaged”. Clear the flag once with: xattr -cr /Applications/cowork-deck.app',
    html: 'No. cowork-deck is not notarized, because there is no paid Apple Developer account behind it, and macOS words that as “damaged”. Clear the flag once with <code>xattr -cr /Applications/cowork-deck.app</code>.',
  },
  {
    group: 'How it works',
    q: 'How many agents can cowork-deck run at once?',
    a: 'As many as the machine can take. cowork-deck starts another agent while there is memory and processor to spare, up to a limit you can set, and lets only tasks that touch different places run together in one project. Test runs and builds wait in a queue.',
  },
  {
    group: 'How it works',
    q: 'Do agents in cowork-deck stop when they have a question?',
    a: 'Mostly not. A cowork-deck agent chooses an answer for now, says why, and goes on; you agree or correct it later. What is dear to change is not merged before you answer. Spending money, deleting for good, releasing to real users and writing to other people always wait.',
  },
  {
    group: 'How it works',
    q: 'What happens when I close the window?',
    a: 'The agents go on. cowork-deck keeps sessions in a small background service, so closing the window ends nothing, and sessions are taken up again after a restart. They do stop while the computer is asleep or off.',
  },
  {
    group: 'How it works',
    q: 'Can agents merge pull requests on their own?',
    a: 'Only in a project you marked as trusted, and never where a merge is itself a release. cowork-deck asks once for each project, and the careful answer is the default.',
  },
  {
    group: 'Phone and other computers',
    q: 'Do I need a server to use cowork-deck?',
    a: 'No, not on one computer. Your phone and your other computers work without one too, through public relays where there is no direct way. Only sync between computers needs a server, and your own is free on Cloudflare.',
    html: 'No, not on one computer. Your phone and your other computers work without one too, through public relays where there is no direct way. Only sync between computers needs a server, and <a href="/guides/own-servers/">your own is free on Cloudflare</a>.',
  },
  {
    group: 'Phone and other computers',
    q: 'Is there a cowork-deck app for iPhone or Android?',
    a: 'It is a web page and not an app in a store: point the camera at the code on the Machines page and add the page to the home screen. It is made for the iPhone and tried there. Android has not been tried yet.',
  },
  {
    group: 'Phone and other computers',
    q: 'Whose servers does cowork-deck send my work through?',
    a: 'None of ours, because there are none. Between your devices cowork-deck connects directly, or through iroh’s public relays, or through a relay of your own. What passes is encrypted between the devices, and a relay cannot read it.',
  },
  {
    group: 'Privacy',
    q: 'What leaves my machine?',
    a: 'What an agent sends to its own provider, what you ask of Jira and GitHub, and what passes between your own devices, encrypted between them. cowork-deck has no account and no telemetry.',
  },
  {
    group: 'Privacy',
    q: 'Where does cowork-deck keep my tokens?',
    a: 'In the system’s keychain, or with gh for GitHub. Agents are told the names of a project’s secrets and never their values.',
  },
  {
    group: 'Privacy',
    q: 'Has the encryption been reviewed?',
    a: 'Not by anybody outside the project. cowork-deck uses known parts, iroh for connections and XChaCha20-Poly1305 for sync, and how they are put together is written down in the repository.',
    html: `Not by anybody outside the project. cowork-deck uses known parts, iroh for connections and XChaCha20-Poly1305 for sync, and how they are put together is <a href="${repo}/blob/main/SECURITY.md" rel="noopener">written down in the repository</a>.`,
  },
  {
    group: 'Next to other tools',
    q: 'How is cowork-deck different from running Claude Code in tmux?',
    a: 'In tmux you are the one who splits the work, makes the worktrees, watches each pane and remembers what is where. In cowork-deck an agent splits it, each part has a worktree and a branch made for it, and what needs you is one list.',
    html: 'In tmux you are the one who splits the work, makes the worktrees, watches each pane and remembers what is where. In cowork-deck an agent splits it, each part has a worktree and a branch made for it, and what needs you is one list. There is <a href="/guides/compare/">a longer comparison</a>.',
  },
  {
    group: 'Next to other tools',
    q: 'How is cowork-deck different from other apps for parallel agents?',
    a: 'Many of them give you a list of workspaces and you start and talk to an agent in each. cowork-deck starts from one conversation: you say everything there, it hands out the tasks, and questions and finished work come back to one place, on your computer or your phone.',
  },
  {
    group: 'Next to other tools',
    q: 'What can cowork-deck not do?',
    a: 'It has no Windows version, its interface is English only, dictation works only where the computer runs Linux, and it speaks to Jira Cloud and not to Jira Server. On a phone it has no browser page.',
  },
]

export const FAQ_GROUPS = [...new Set(FAQ.map((f) => f.group))]
