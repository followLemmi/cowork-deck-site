/* The features, in one list: the front page, the index, each feature's page and
 * llms.txt read from here, so nothing is described two ways.
 *
 * `query` is the question the page answers. If its first screen does not answer it,
 * the page is wrong, not the question. */

export type FeatureMeta = {
  slug: string
  title: string
  /* The page's <h1>. */
  heading: string
  /* The <title>. With " — cowork-deck" it must stay within 60 characters. */
  titleTag: string
  /* Under 155 characters, and unlike any other page's. */
  description: string
  summary: string
  query: string
  /* The name of a shot in public/img, of which there is a light and a dark one. */
  shot?: string
  alt?: string
  /* A shot of the phone, which is tall. */
  phone?: boolean
}

export const FEATURES: FeatureMeta[] = [
  {
    slug: 'multiple-claude-code-sessions',
    title: 'Agents in parallel',
    heading: 'Run many Claude Code and Codex agents from one conversation',
    titleTag: 'Run multiple Claude Code agents in parallel',
    description:
      'Write what you want done, several things at once if you like. One agent splits it and hands it out; each part gets its own git worktree, branch and pull request.',
    summary: 'You talk to one agent. It splits the work and gives each part to an agent with its own worktree and branch.',
    query: 'How do I run several Claude Code agents at once?',
    shot: 'session',
    alt: 'A session in cowork-deck: several things asked for in one message and how they were split. Beside it two questions, and the agents as connected blocks.',
  },
  {
    slug: 'questions-that-do-not-stop-work',
    title: 'Questions that stop nothing',
    heading: 'Agents that ask you, and keep working meanwhile',
    titleTag: 'Coding agents that ask without stopping',
    description:
      'Every question of every agent is in one list, with what it chose for now. You agree or correct it. Money, deletion, releases and messages always wait for you.',
    summary: 'Everything your agents ask is one list. Each question says what was chosen for now, and work goes on.',
    query: 'How do I stop babysitting coding agents?',
    shot: 'overview',
    alt: 'The Overview page of cowork-deck: two questions with what was chosen meanwhile, and sessions that wait for the person.',
  },
  {
    slug: 'claude-code-from-your-phone',
    title: 'Your phone',
    heading: 'Follow and answer your coding agents from your phone',
    titleTag: 'Use Claude Code from your phone',
    description:
      'Point your phone at a code and it shows the same sessions as your computer. Answer questions, accept work, start more. End-to-end encrypted, no app to install.',
    summary: 'The same sessions on your phone. It is told when an agent asks, and you answer from wherever you are.',
    query: 'Can I control Claude Code from my phone?',
    shot: 'phone',
    alt: 'cowork-deck on a phone: finished work with pictures of before and after, and buttons to accept it or have it fixed.',
    phone: true,
  },
  {
    slug: 'jira-and-github-issues',
    title: 'Jira and GitHub',
    heading: 'Hand a Jira or GitHub issue to a coding agent',
    titleTag: 'Give Jira and GitHub issues to Claude Code',
    description:
      'Jira Cloud and GitHub issues on one page, as a list or a board. Pick one or several, give them to a session, and read and merge the pull request in the same window.',
    summary: 'Your issues as a list or a board. Give one, or several, to a session, and merge what comes back.',
    query: 'How do I give a Jira issue to Claude Code?',
    shot: 'work',
    alt: 'The Work page of cowork-deck on a Jira project: filters, issues with type, state and assignee, and an epic with its parts.',
  },
  {
    slug: 'project-memory',
    title: 'Memory',
    heading: 'Coding agents that remember what earlier ones decided',
    titleTag: 'Long-term memory for Claude Code',
    description:
      'What a task did and decided is kept as Markdown on your disk, and every later agent searches it before it begins. Nothing is indexed in a cloud.',
    summary: 'What was done and why is kept as Markdown on your disk, and each new agent looks there first.',
    query: 'How do I give Claude Code memory between sessions?',
    shot: 'memory',
    alt: 'The Memory page of cowork-deck: notes grouped by project, with a search field and lessons that hold for every project.',
  },
  {
    slug: 'several-computers',
    title: 'Other computers',
    heading: 'Work on your other machines without opening a port',
    titleTag: 'Coding agents on a remote machine',
    description:
      'Pair a desktop, a laptop or a server once, by code or over SSH. Agents run where the project is, and one window shows them all. Optional end-to-end encrypted sync.',
    summary: 'Pair a machine once, then work on it and update it from here. Sync projects, memory and conversations if you want to.',
    query: 'How do I run coding agents on a remote server?',
    shot: 'machines',
    alt: 'The Machines page of cowork-deck: the version each machine has with a button to update everything, a build server this computer reaches, and a laptop that reaches this one.',
  },
  {
    slug: 'scenarios-and-schedules',
    title: 'Automations',
    heading: 'Prompts that run every hour, day or week',
    titleTag: 'Schedule Claude Code to run on its own',
    description:
      'Save a prompt you use again and again and run it with one press or on a schedule: last night’s build, dependencies, release notes. Each run is on the record.',
    summary: 'Save a prompt and run it with one press, or every hour, day or week. Every run is on the record.',
    query: 'Can I schedule Claude Code?',
    shot: 'automations',
    alt: 'The Automations page of cowork-deck: four saved prompts with their schedules, and a list of runs with what each one said.',
  },
  {
    slug: 'github-account-per-workspace',
    title: 'An account per project',
    heading: 'Two GitHub accounts on one machine, with no switching',
    titleTag: 'Two GitHub accounts on one machine',
    description:
      'Choose a GitHub account for each project. Its agents push, open pull requests and commit as that account, at the same time as others, without gh auth switch.',
    summary: 'Agents push and open pull requests as the account of their project, whichever one gh uses elsewhere.',
    query: 'How do I use two GitHub accounts at once?',
    shot: 'project',
    alt: 'The settings of a project in cowork-deck: its name, colour and GitHub account, then secrets and what is copied into each new worktree.',
  },
  {
    slug: 'browser-for-coding-agents',
    title: 'Browser',
    heading: 'A real browser beside the agent',
    titleTag: 'A browser for coding agents',
    description:
      'A real Chrome runs where the project is, so localhost is that machine’s. Point at part of a page to talk about it. An agent uses the browser only if you allow it.',
    summary: 'A real Chrome where the project runs. Point at an element and say what is wrong with it.',
    query: 'How does a coding agent check its work in a browser?',
  },
]

export const featureBySlug = (slug: string) => {
  const f = FEATURES.find((x) => x.slug === slug)
  if (!f) throw new Error(`no such feature: ${slug}`)
  return f
}
