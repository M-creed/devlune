/**
 * English copy. This file is the source of truth for every translated string:
 * the Arabic and Chinese dictionaries are typed against it, so a missing key is
 * a build error rather than a blank line on the page.
 *
 * English is the primary language of the site; the strings here are the ones
 * that were already on the pages, unchanged.
 */
export const en = {
  languageName: 'English',
  languageShort: 'EN',

  nav: {
    home: 'Home',
    tools: 'Tools',
    categories: 'Categories',
    guide: 'Guide',
    about: 'About',
    github: 'GitHub',
    releases: 'Releases',
  },

  a11y: {
    homeLink: 'home',
    mainNav: 'Main',
    mobileNav: 'Mobile',
    searchTools: 'Search tools',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    changeTheme: 'Change theme',
    changeLanguage: 'Change language',
    languageMenu: 'Language',
    breadcrumb: 'Breadcrumb',
    loadingTool: 'Loading tool',
    categoriesHeading: 'Categories',
  },

  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  search: {
    dialogTitle: 'Search tools',
    close: 'Close search',
    hint: 'Use the arrow keys to move through results and Enter to open a tool. Press Escape to close.',
    placeholder: 'Search tools, for example "json" or "base64"',
    noMatch: 'No tool matches',
    tryShorter: 'Try a shorter word or browse the',
    directory: 'tools directory',
  },

  releasesMenu: {
    allVersions: 'All versions',
    loading: 'loading versions…',
    loadError: 'Could not load versions. All versions still works.',
    latest: 'latest',
  },

  footer: {
    tagline: 'No account, no tracking, no stored queries.',
    tools: 'Tools',
    product: 'Product',
    legal: 'Legal',
    allTools: 'All tools',
    categories: 'Categories',
    guide: 'Guide',
    changelog: 'Changelog',
    releases: 'Releases',
    about: 'About',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    license: 'License',
    feedback: 'Feedback',
    builtFor: 'built for developers, no trackers',
  },

  counts: {
    tools: (n: number): string => (n === 1 ? 'tool' : 'tools'),
    workingTools: (n: number) => `${n} working tools`,
    runOffline: (n: number) => `${n} run fully offline`,
    toolsAcross: (n: number, categories: number) =>
      `${n} working tools across ${categories} categories.`,
    toolsInCategory: (n: number) => `${n} ${n === 1 ? 'tool' : 'tools'}`,
    plannedInCategory: (n: number) => `, ${n} planned`,
    results: (n: number) => `${n} ${n === 1 ? 'tool' : 'tools'}`,
    favourites: (n: number) => `Favourites (${n})`,
  },

  home: {
    heroCommand: 'devlune tools --list',
    heroTools: (n: number) => `${n} tools`,
    titleLine1: 'Everything developers need.',
    titleLine2: 'One place.',
    intro:
      'A free toolkit for everyday work: format JSON, encode strings, generate IDs, test regex, decode tokens, resolve DNS. Fast, quiet, and almost entirely in your browser.',
    exploreAll: 'Explore all tools',
    viewSource: 'View source',
    mitLicensed: 'MIT licensed',
    stripNoAccounts: 'no accounts',
    stripNoStored: 'no stored queries',
    stripNoTrackers: 'no trackers',
    stripFavourites: 'favourites & recents stay in your browser',
    popularTitle: 'Popular tools',
    popularSub: 'The ones developers reach for most often.',
    allToolsLink: 'All tools →',
    browseTitle: 'Browse by category',
    browseSub: 'Eight focused groups.',
    allCategoriesLink: 'All categories →',
    whyTitle: 'Why DevLune?',
    whySub: "Most tools ask you to paste data into someone else's server.",
    reasons: [
      {
        title: 'Free, no limits',
        body: 'No trial, no card, no usage cap and no premium tier.',
      },
      {
        title: 'Local by default',
        body: 'Most tools never leave your browser. The five network tools use one endpoint and store nothing.',
      },
      { title: 'No account', body: 'Favourites and recents live in your own browser storage.' },
      { title: 'Open source', body: 'MIT licensed, so you can read exactly what runs.' },
    ],
    ctaTitle: 'Missing a tool you use every day?',
    ctaBody:
      'DevLune is open source. Open an issue with the tool you need and it can be considered for the next release.',
    ctaButton: 'Suggest a tool',
  },

  toolsPage: {
    seoTitle: 'All tools',
    seoDescription:
      'Browse every DevLune tool: JSON formatters, encoders, generators, a regex tester, SQL and Linux helpers, security utilities and network lookups. All free, and most run entirely in your browser.',
    title: 'All tools',
    intro:
      'No account, no tracking, and nothing you type is stored. Most run entirely in your browser; the five network tools use one endpoint on our server, and each of those says so on its page.',
    filterPlaceholder: 'Filter tools by name, keyword or category',
    filterAria: 'Filter tools',
    clearFilter: 'Clear filter',
    allTools: 'All tools',
    favourites: 'Favourites',
    resultLine: (n: number) => `${n} ${n === 1 ? 'tool' : 'tools'}`,
    inCategory: (name: string) => ` in ${name}`,
    matching: (query: string) => ` matching "${query}"`,
    noMatchTitle: 'No tools match that filter.',
    noMatchBody:
      'Try a different keyword, clear the category filter, or turn off the favourites filter.',
    resetFilters: 'Reset filters',
    plannedTitle: 'Planned tools',
    plannedBody:
      'These need a server to make network requests safely. They will be added with a server-side proxy that validates input, blocks private addresses and rate-limits requests. Until then they are listed as planned, not shipped.',
  },

  categoriesPage: {
    seoTitle: 'Tool categories',
    seoDescription:
      'Every DevLune category in one view: JSON, encoding, generators, regex, database, Linux, security, and web and network tools.',
    title: 'Tool categories',
    intro:
      'Tools are grouped by the problem they solve. Pick a category to see everything inside it.',
    plannedBadge: 'Planned',
  },

  toolPage: {
    notFoundTitle: 'Tool not found',
    notFoundDescription: 'This tool does not exist on DevLune.',
    runsInBrowser: '● runs in your browser',
    serverAssisted: '● server-assisted',
    planned: 'planned',
    save: 'Save to favourites',
    saved: 'Saved',
    runsLocally: 'runs locally',
    serverAssistedShort: 'server-assisted',
    howToUse: 'How to use it',
    privacyTitle: 'Privacy',
    privacyPlanned:
      'When this tool ships, requests will go through the DevLune backend proxy, and the page will say exactly which external service is contacted.',
    privacyLocal:
      'Processing happens in this tab. Nothing is uploaded, logged or stored by DevLune.',
    privacyServer:
      'This tool asks a DevLune endpoint on this domain, which makes the request and keeps no copy of it. The input panel above says exactly what is sent and which service answers.',
    related: 'Related',
    notAvailableTitle: 'This tool is not available yet',
    notAvailableBody:
      'It is listed here so the roadmap is honest about what exists. Every tool marked as available works fully today.',
    browseAvailable: 'Browse available tools',
    notesHeading: 'Notes',
    englishLabelsNote: 'This tool\u2019s own labels are in English for now.',
  },

  releasesPage: {
    seoTitle: 'Releases',
    seoDescription:
      'Every published DevLune version, loaded live from GitHub, with the release notes for each tag.',
    kicker: 'releases',
    title: 'Versions',
    intro:
      "Every published version, read live from the repository's GitHub releases. The notes below are the release notes themselves, not a summary written for this page.",
    openOnGitHub: 'Open on GitHub',
    loading: 'loading versions from GitHub...',
    couldNotLoadTitle: 'Could not load the versions',
    tryAgain: 'Try again',
    viewOnGitHub: 'View on GitHub',
    noReleasesTitle: 'No releases yet',
    noReleasesBody:
      'The repository has no published releases at the moment. Tags appear here as soon as a release is published on GitHub.',
    checkAgain: 'Check again',
    latest: 'latest',
    prerelease: 'pre-release',
    githubRelease: 'GitHub release →',
    noNotes: 'This release has no notes.',
    loadedFrom: (source: string, ms: number) =>
      `loaded from ${source} · ${ms} ms · cached for a few minutes`,
    unpublished: 'unpublished',
    notesInEnglish: 'Release notes are published in English.',
  },

  releasePage: {
    seoDescription: (tag: string) =>
      `DevLune ${tag}: the release notes for this version, read live from GitHub.`,
    backToAll: 'All versions',
    notFoundTitle: 'Version not found',
    notFoundBody: (tag: string) =>
      `There is no published release tagged ${tag}. It may have been renamed, or it is not published yet.`,
    browseAll: 'See all versions',
    otherVersions: 'Other versions',
    published: 'published',
    loadFailed: 'Could not load this version.',
  },

  changelogPage: {
    seoTitle: 'Changelog',
    seoDescription:
      'Every DevLune release with what changed, what was fixed and what is still missing. The same notes that ship with each GitHub release.',
    kicker: 'changelog',
    title: 'What changed',
    intro:
      'Every release, with what was added and what is still missing. These are the same notes that ship with the GitHub release for each version, generated from one source so the site and the repository cannot drift apart.',
    githubRelease: 'GitHub release →',
    sections: {
      added: 'Added',
      changed: 'Changed',
      fixed: 'Fixed',
      security: 'Security',
      known: 'Known limitations',
    },
    following: 'Following the project? Watch the',
    followingRepository: 'repository',
    followingMiddle: 'for releases, or read the',
    followingGuide: 'guide',
    followingEnd: 'to see what the tools do.',
  },

  aboutPage: {
    seoTitle: 'About',
    seoDescription:
      'Why DevLune exists: a free, privacy-first developer toolkit, local-first by design, with no accounts, no tracking and no stored queries.',
    title: 'About DevLune',
    intro:
      'DevLune is a free developer toolkit: a single place for the small, repetitive tasks that break focus, such as formatting a JSON payload, decoding a token, generating a UUID or checking a cron expression. It started as a simple question: why does every one of those tasks mean opening a different website, often one covered in ads, that asks you to paste your data into a server you know nothing about?',
    workingTools: 'working tools',
    categories: 'categories',
    runInBrowser: 'run in your browser',
    howTitle: 'How it works',
    howBody1:
      'DevLune is a single-page application built with React, TypeScript, Vite and Tailwind CSS. Most tools run entirely in your browser: parsing, formatting, hashing and generation all use browser APIs such as the Web Crypto API. There is no account system and no database, and nothing you paste into a local tool is sent anywhere.',
    howBody2a:
      "Five tools genuinely need a server, because a browser cannot query DNS, read another site's response headers or inspect a TLS certificate: DNS Lookup, IP Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. Each one is marked",
    howBody2b:
      'in the directory and on its own page, which also says what is sent and which service answers. They run through one endpoint on this domain that validates the input, refuses loopback, private, link-local and cloud metadata addresses, limits redirects, times out, and keeps no copy of the query.',
    principlesTitle: 'Principles',
    principles: [
      {
        title: 'Free, without a catch.',
        body: 'No account, no trial, no usage cap and no advertising.',
      },
      {
        title: 'Local by default.',
        body: 'If a tool ever needs to talk to a server, the page says so before you use it.',
      },
      {
        title: 'Honest output.',
        body: 'Errors are reported with a reason. A tool that cannot do something correctly says so instead of returning a plausible guess.',
      },
      {
        title: 'Open source.',
        body: 'The code is public under the MIT licence, so the claims on this site can be checked against what actually runs.',
      },
    ],
    builtInOpenTitle: 'Built in the open',
    builtInOpenBody1: 'The source code lives at',
    builtInOpenBody2:
      'Bug reports, tool suggestions and pull requests are welcome. If a tool you use daily is missing, open an issue and describe the workflow it would replace.',
    contactTitle: 'Contact',
    contactBody1: "Feedback and questions go through the project's GitHub issues. See the",
    contactLink: 'contact page',
    contactBody2: 'for details.',
    serverAssistedBadge: 'server-assisted',
  },

  contactPage: {
    seoTitle: 'Contact',
    seoDescription:
      'Report a bug, suggest a tool or report a security issue in DevLune through the public issue tracker.',
    title: 'Contact',
    intro:
      'DevLune is a small open-source project, so all communication happens in the public issue tracker. That keeps answers searchable for everyone who hits the same problem.',
    bugTitle: 'Report a bug or suggest a tool',
    bugBody:
      'Open an issue with the tool name, what you expected and what happened. Include the input if it is not sensitive.',
    bugLink: 'Open the issue tracker',
    securityTitle: 'Security issues',
    securityBody:
      "If you find a vulnerability, please do not open a public issue. Use GitHub's private vulnerability reporting on the repository instead, and give the project time to respond before disclosing it.",
    securityLink: 'Private report',
    noMailingList:
      'There is no mailing list and no newsletter. If you want to follow the project, star or watch the repository on GitHub.',
  },

  guidePage: {
    seoTitle: 'Guide',
    seoDescription:
      'How to use DevLune: finding a tool, running it, keyboard shortcuts, what runs locally and what uses the server, and how to add a tool or report a problem.',
    kicker: 'guide',
    title: 'How to use DevLune',
    intro:
      'DevLune is a set of small developer tools that open in a browser tab. There is nothing to install and no account to create. Most tools run entirely in your browser and never send what you paste anywhere. The five network tools are the exception: they send one query to an endpoint on this domain, which answers it and keeps no copy. This page explains how the site works, how to move around it quickly, and how to add a tool if one is missing.',
    whatTitle: 'What DevLune is',
    whatBody1a: (n: number) =>
      `${n} utilities for the work between the interesting parts: formatting a JSON payload before you send it, decoding a token to see why it expired, generating a UUID for a fixture, checking what 755 actually grants, resolving a domain or reading a certificate. Each one is a page with an input, an output, and the explanation you would otherwise search for.`,
    whatBody2a:
      'Tools are grouped into eight categories: database, Linux, security, web and network, JSON, encoding, generators and regex. The',
    whatBody2b: 'lists all of them with a search box and category filters.',
    usingTitle: 'Running a tool',
    steps: [
      {
        title: 'Find the tool',
        body: 'Search from the header, or browse the directory by category. The search matches tool names, keywords and categories, so "base64", "encode" and "encoding" all reach the same page.',
      },
      {
        title: 'Paste your input',
        body: 'Every tool has an input area and an output area side by side. On a phone they stack: input first, then the result.',
      },
      {
        title: 'Read the result, or the error',
        body: 'When a value cannot be processed, the tool says why, with the line and column where it can. It never returns a plausible guess.',
      },
      {
        title: 'Copy what you need',
        body: 'Copy buttons sit next to every output. Nothing is saved, so copy the result before you close the tab.',
      },
    ],
    localTitle: 'What runs locally, and what does not',
    localBody1a:
      'Each tool is JavaScript that runs in the page you are looking at. Formatting JSON is',
    localBody1b: 'and',
    localBody1c:
      ", hashing is the browser's Web Crypto API, and the regex tester runs in a Web Worker so a slow pattern cannot freeze the page. None of that needs a server, so none of it sends your input anywhere.",
    localBody2:
      "You do not have to take that on trust. Open your browser's developer tools, switch to the Network tab, and use a local tool: you will see no request carrying your input. The site loads its own files and nothing else.",
    localBody3a:
      "Five network tools are the exception, because a browser cannot make DNS queries, read another site's response headers or open a TLS connection on its own: DNS Lookup, IP Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. Each of those sends one query to a DevLune endpoint under",
    localBody3b:
      ', which validates the input, refuses private and internal addresses, and keeps no log and no copy of the query. The page for each of those tools names the service it contacts and what is sent.',
    localBody4a:
      'The only data the site stores is in your own browser: your theme, your favourites and a short list of recently opened tools. Clear them from the tools directory whenever you like. The',
    localBody4b: 'has the full detail.',
    shortcutsTitle: 'Keyboard shortcuts',
    shortcutsKeys: 'Keys',
    shortcutsAction: 'Action',
    shortcuts: [
      { keys: 'Ctrl K / ⌘ K', action: 'Open tool search from anywhere on the site' },
      { keys: '↑ / ↓', action: 'Move through the search results' },
      { keys: 'Enter', action: 'Open the highlighted tool' },
      { keys: 'Esc', action: 'Close the search dialog' },
    ],
    shortcutsNote:
      'Shortcuts work on the search dialog. On a phone, the search button in the header opens the same dialog.',
    contributeTitle: 'Adding a tool or reporting a problem',
    contributeBody1:
      'DevLune is open source under the MIT licence. If a tool you use daily is missing, open an issue describing the task it would replace and what you use today. If something is broken, include the input (when it is not sensitive), what you expected, what happened, and your browser.',
    contributeBody2a: 'Pull requests are welcome. A new tool needs its logic in',
    contributeBody2b: 'with unit tests, an entry in the tool registry, and a usage guide. The',
    contributeBody2c: 'has the steps.',
    contributionGuide: 'contribution guide',
    openIssue: 'Open an issue',
    reportVulnerability: 'Report a vulnerability',
    startTitle: 'Start somewhere',
    changedTitle: 'What changed',
    changedBody1: 'Every release is documented on the',
    changedBody2: ', with the same notes that go into the GitHub release.',
    changelogLink: 'changelog page',
  },

  notFound: {
    seoTitle: 'Page not found',
    seoDescription: 'The page you were looking for does not exist on DevLune.',
    title: 'This page does not exist',
    body: 'The link may be out of date. The tools directory has everything that is available right now.',
    browseTools: 'Browse tools',
    home: 'Home',
  },

  legal: {
    englishOnly:
      'This page is published in English only, and the English text is the version that applies.',
  },

  common: {
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Failed',
    output: 'Output',
    outputEmpty: 'Output appears here.',
  },
};

export type Dictionary = typeof en;
