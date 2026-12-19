import type { Dictionary } from './en';

/**
 * Simplified Chinese copy. Typed against the English dictionary, so every key
 * here has to exist: a forgotten string is a type error, not a blank line on
 * the page. Product and protocol names (JSON, Base64, DNS, GitHub) stay in
 * Latin script.
 */
export const zh: Dictionary = {
  languageName: '简体中文',
  languageShort: 'ZH',

  nav: {
    home: '首页',
    tools: '工具',
    categories: '分类',
    guide: '指南',
    about: '关于',
    github: 'GitHub',
    releases: '版本',
  },

  a11y: {
    homeLink: '首页',
    mainNav: '主导航',
    mobileNav: '移动导航',
    searchTools: '搜索工具',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    skipToContent: '跳到主要内容',
    changeTheme: '切换主题',
    changeLanguage: '切换语言',
    languageMenu: '语言',
    breadcrumb: '面包屑导航',
    loadingTool: '正在加载工具',
    categoriesHeading: '分类',
  },

  theme: {
    light: '浅色',
    dark: '深色',
    system: '跟随系统',
  },

  search: {
    dialogTitle: '搜索工具',
    close: '关闭搜索',
    hint: '用方向键在结果中移动，按 Enter 打开工具，按 Escape 关闭。',
    placeholder: '搜索工具，例如 "json" 或 "base64"',
    noMatch: '没有匹配的工具',
    tryShorter: '换个更短的词，或者浏览',
    directory: '工具目录',
  },

  releasesMenu: {
    allVersions: '所有版本',
    loading: '正在加载版本…',
    loadError: '无法加载版本列表。「所有版本」仍然可用。',
    latest: '最新',
  },

  footer: {
    tagline: '无需账号，不做追踪，不保存你输入的内容。',
    tools: '工具',
    product: '产品',
    legal: '法律',
    allTools: '所有工具',
    categories: '分类',
    guide: '指南',
    changelog: '更新日志',
    releases: '版本',
    about: '关于',
    privacy: '隐私政策',
    terms: '使用条款',
    license: '许可证',
    feedback: '反馈',
    builtFor: '为开发者而做，没有追踪器',
  },

  counts: {
    tools: (n: number) => (n === 1 ? '个工具' : '个工具'),
    workingTools: (n: number) => `${n} 个可用工具`,
    runOffline: (n: number) => `${n} 个完全离线运行`,
    toolsAcross: (n: number, categories: number) =>
      `${n} 个可用工具，分布在 ${categories} 个分类中。`,
    toolsInCategory: (n: number) => `${n} 个工具`,
    plannedInCategory: (n: number) => `，${n} 个计划中`,
    results: (n: number) => `${n} 个工具`,
    favourites: (n: number) => `收藏（${n}）`,
  },

  home: {
    heroCommand: 'devlune tools --list',
    heroTools: (n: number) => `${n} 个工具`,
    titleLine1: '开发者需要的一切。',
    titleLine2: '都在一处。',
    intro:
      '免费的日常工具箱：格式化 JSON、编码字符串、生成 ID、测试正则、解码令牌、查询 DNS。快速、安静，而且几乎全部在你的浏览器里运行。',
    exploreAll: '浏览全部工具',
    viewSource: '查看源码',
    mitLicensed: 'MIT 许可',
    stripNoAccounts: '无需账号',
    stripNoStored: '不保存查询',
    stripNoTrackers: '没有追踪器',
    stripFavourites: '收藏和最近使用都留在你的浏览器里',
    popularTitle: '热门工具',
    popularSub: '开发者最常使用的几个。',
    allToolsLink: '全部工具 →',
    browseTitle: '按分类浏览',
    browseSub: '八个专类分组。',
    allCategoriesLink: '全部分类 →',
    whyTitle: '为什么选 DevLune？',
    whySub: '大多数工具要你把数据粘贴到别人的服务器上。',
    reasons: [
      { title: '免费，没有限制', body: '没有试用期，不用绑卡，没有用量上限，也没有付费版。' },
      {
        title: '默认在本地运行',
        body: '大多数工具不会离开你的浏览器。五个网络工具只调用一个接口，并且什么都不保存。',
      },
      { title: '无需账号', body: '收藏和最近使用只保存在你自己的浏览器存储里。' },
      { title: '开源', body: '采用 MIT 许可，你可以读到实际运行的每一行代码。' },
    ],
    ctaTitle: '缺少你每天都要用的工具？',
    ctaBody: 'DevLune 是开源的。提交一个 issue 说明你需要的工具，它可能被放进下一个版本。',
    ctaButton: '建议一个工具',
  },

  toolsPage: {
    seoTitle: '所有工具',
    seoDescription:
      '浏览 DevLune 的全部工具：JSON 格式化、编码、生成器、正则测试、SQL 与 Linux 辅助、安全工具和网络查询。全部免费，大多数完全在浏览器中运行。',
    title: '所有工具',
    intro:
      '无需账号，不做追踪，你输入的内容也不会被保存。大多数工具完全在浏览器里运行；五个网络工具调用我们服务器上的一个接口，每一个都会在自己的页面里说明这一点。',
    filterPlaceholder: '按名称、关键词或分类筛选工具',
    filterAria: '筛选工具',
    clearFilter: '清除筛选',
    allTools: '所有工具',
    favourites: '收藏',
    resultLine: (n: number) => `${n} 个工具`,
    inCategory: (name: string) => `，位于 ${name}`,
    matching: (query: string) => `，匹配 "${query}"`,
    noMatchTitle: '没有工具符合这个筛选条件。',
    noMatchBody: '换一个关键词，清除分类筛选，或者关闭收藏筛选。',
    resetFilters: '重置筛选',
    plannedTitle: '计划中的工具',
    plannedBody:
      '这些工具需要一个服务器来安全地发起网络请求。它们会通过一个服务端代理上线，该代理会校验输入、屏蔽内网地址并限制请求频率。在那之前它们只列为计划，不算已上线。',
  },

  categoriesPage: {
    seoTitle: '工具分类',
    seoDescription:
      '一页看全 DevLune 的所有分类：JSON、编码、生成器、正则、数据库、Linux、安全，以及 Web 与网络工具。',
    title: '工具分类',
    intro: '工具按它们解决的问题分组。选择一个分类，查看其中的全部内容。',
    plannedBadge: '计划中',
  },

  toolPage: {
    notFoundTitle: '找不到该工具',
    notFoundDescription: 'DevLune 上没有这个工具。',
    runsInBrowser: '● 在你的浏览器中运行',
    serverAssisted: '● 服务器辅助',
    planned: '计划中',
    save: '加入收藏',
    saved: '已收藏',
    runsLocally: '本地运行',
    serverAssistedShort: '服务器辅助',
    howToUse: '使用方法',
    privacyTitle: '隐私',
    privacyPlanned:
      '这个工具上线后，请求会经过 DevLune 的后端代理，页面会明确说明连接了哪个外部服务。',
    privacyLocal: '处理就在这个标签页里完成。DevLune 不会上传、记录或保存任何内容。',
    privacyServer:
      '这个工具会请求本域名下的一个 DevLune 接口，由它发起请求，并且不保留副本。上方的输入面板会说明具体发送了什么、由哪个服务回答。',
    related: '相关工具',
    notAvailableTitle: '这个工具还没有上线',
    notAvailableBody:
      '把它列在这里，是为了让路线图诚实地反映现状。所有标注为可用的工具现在都能完整使用。',
    browseAvailable: '浏览可用工具',
    notesHeading: '说明',
    englishLabelsNote: '这个工具内部的标签目前仍是英文。',
  },

  releasesPage: {
    seoTitle: '版本',
    seoDescription: 'DevLune 的每个已发布版本，直接从 GitHub 读取，并带有每个版本的发布说明。',
    kicker: 'releases',
    title: '版本',
    intro:
      '每个已发布的版本，直接从仓库的 GitHub releases 读取。下面的说明就是发布说明本身，不是为这个页面另写的摘要。',
    openOnGitHub: '在 GitHub 打开',
    loading: '正在从 GitHub 加载版本...',
    couldNotLoadTitle: '无法加载版本',
    tryAgain: '重试',
    viewOnGitHub: '在 GitHub 查看',
    noReleasesTitle: '还没有版本',
    noReleasesBody: '仓库目前没有已发布的版本。一旦在 GitHub 上发布，这里就会出现对应的标签。',
    checkAgain: '再检查一次',
    latest: '最新',
    prerelease: '预发布',
    githubRelease: 'GitHub 发布页 →',
    noNotes: '这个版本没有发布说明。',
    loadedFrom: (source: string, ms: number) => `来自 ${source} · ${ms} 毫秒 · 缓存几分钟`,
    unpublished: '未发布',
    notesInEnglish: '发布说明以英文发布。',
  },

  releasePage: {
    seoDescription: (tag: string) => `DevLune ${tag}：这个版本的发布说明，直接从 GitHub 读取。`,
    backToAll: '所有版本',
    notFoundTitle: '找不到该版本',
    notFoundBody: (tag: string) =>
      `没有标记为 ${tag} 的已发布版本。它可能被改名了，或者还没有发布。`,
    browseAll: '查看所有版本',
    otherVersions: '其他版本',
    published: '发布于',
    loadFailed: '无法加载这个版本。',
  },

  changelogPage: {
    seoTitle: '更新日志',
    seoDescription:
      'DevLune 的每个版本，改了什么、修了什么、还缺什么。与每个 GitHub 发布附带的说明相同。',
    kicker: 'changelog',
    title: '变更内容',
    intro:
      '每个版本，包含新增的内容和仍然缺失的部分。这些说明与每个 GitHub 发布附带的说明相同，由同一个来源生成，所以网站和仓库不会出现偏差。',
    githubRelease: 'GitHub 发布页 →',
    sections: {
      added: '新增',
      changed: '变更',
      fixed: '修复',
      security: '安全',
      known: '已知限制',
    },
    following: '想跟进这个项目？在 GitHub 上关注',
    followingRepository: '仓库',
    followingMiddle: '获取版本通知，或者阅读',
    followingGuide: '指南',
    followingEnd: '了解这些工具能做什么。',
  },

  aboutPage: {
    seoTitle: '关于',
    seoDescription:
      'DevLune 为什么存在：一个免费、隐私优先的开发者工具箱，默认本地运行，无需账号，不做追踪，不保存查询。',
    title: '关于 DevLune',
    intro:
      'DevLune 是一个免费的开发者工具箱：把那些打断思路的小事集中到一处，比如发送前格式化一段 JSON、解码一个令牌看看它为什么过期、为测试生成一个 UUID，或者检查一个 cron 表达式。它始于一个简单的问题：为什么每一件这样的小事都要打开另一个网站，往往还满是广告，还要你把数据粘贴到一个你完全不了解的服务器上？',
    workingTools: '个可用工具',
    categories: '个分类',
    runInBrowser: '在浏览器中运行',
    howTitle: '它是怎么工作的',
    howBody1:
      'DevLune 是一个用 React、TypeScript、Vite 和 Tailwind CSS 构建的单页应用。大多数工具完全在浏览器里运行：解析、格式化、哈希和生成都使用浏览器 API，例如 Web Crypto API。没有账号系统，也没有数据库，你粘贴到本地工具里的内容不会发到任何地方。',
    howBody2a:
      '有五个工具确实需要服务器，因为浏览器无法自己查询 DNS、读取其他网站的响应头或检查 TLS 证书：DNS Lookup、IP Lookup、HTTP Headers Checker、SSL/TLS Certificate Checker 和 My Public IP。每一个都在目录和各自的页面里标注为',
    howBody2b:
      '，页面上还会说明发送了什么、由哪个服务回答。它们通过本域名下的一个接口运行，该接口会校验输入，拒绝回环、私有、链路本地和云元数据地址，限制重定向，设有超时，并且不保留查询的任何副本。',
    principlesTitle: '原则',
    principles: [
      { title: '免费，没有套路。', body: '没有账号，没有试用期，没有用量上限，也没有广告。' },
      { title: '默认本地。', body: '如果某个工具需要和服务器通信，页面会在你使用之前说明。' },
      {
        title: '诚实的输出。',
        body: '出错时会给出原因。做不到的工具会直说，而不是给出一个看起来合理的猜测。',
      },
      { title: '开源。', body: '代码以 MIT 许可公开，所以本站的说法可以和实际运行的代码对照。' },
    ],
    builtInOpenTitle: '公开构建',
    builtInOpenBody1: '源码在',
    builtInOpenBody2:
      '欢迎提交问题、工具建议和 pull request。如果你每天使用的工具缺失，提交一个 issue，描述它能替代的工作流程。',
    contactTitle: '联系',
    contactBody1: '反馈和问题通过项目的 GitHub issues 处理。详情见',
    contactLink: '联系页面',
    contactBody2: '。',
    serverAssistedBadge: '服务器辅助',
  },

  contactPage: {
    seoTitle: '联系',
    seoDescription: '通过公开的问题追踪器报告 DevLune 的 bug、建议工具或报告安全问题。',
    title: '联系',
    intro:
      'DevLune 是一个小型开源项目，所以所有交流都发生在公开的问题追踪器里。这样遇到同样问题的人都能搜到答案。',
    bugTitle: '报告 bug 或建议工具',
    bugBody: '提交 issue，写明工具名称、你期望的结果和实际发生的情况。如果不敏感，请附上输入内容。',
    bugLink: '打开问题追踪器',
    securityTitle: '安全问题',
    securityBody:
      '如果你发现漏洞，请不要开公开 issue。请使用 GitHub 仓库的私密漏洞报告功能，并在公开之前给项目留出响应时间。',
    securityLink: '私密报告',
    noMailingList:
      '没有邮件列表，也没有newsletter。想跟进项目，就在 GitHub 上 star 或 watch 这个仓库。',
  },

  guidePage: {
    seoTitle: '指南',
    seoDescription:
      '如何使用 DevLune：找到工具、运行工具、键盘快捷键、哪些在本地运行、哪些使用服务器，以及如何添加工具或报告问题。',
    kicker: 'guide',
    title: '如何使用 DevLune',
    intro:
      'DevLune 是一组在浏览器标签页里打开的小工具。不需要安装任何东西，也不需要注册账号。大多数工具完全在浏览器里运行，你粘贴的内容不会发到任何地方。五个网络工具是例外：它们向本域名下的一个接口发送一次查询，接口回答后不保留副本。本页说明网站如何工作、如何快速操作，以及缺少工具时怎么添加。',
    whatTitle: 'DevLune 是什么',
    whatBody1a: (n: number) =>
      `${n} 个工具，专门处理那些介于「有意思的部分」之间的工作：发送前格式化 JSON、解码令牌看它为什么过期、为测试数据生成 UUID、确认 755 到底给了什么权限、解析域名或读取证书。每一个都是一个页面，有输入、有输出，还有你本来要另外去搜的说明。`,
    whatBody2a: '工具分为八个分类：数据库、Linux、安全、Web 与网络、JSON、编码、生成器和正则。',
    whatBody2b: '把它们全部列出，并带有搜索框和分类筛选。',
    usingTitle: '运行一个工具',
    steps: [
      {
        title: '找到工具',
        body: '从顶部搜索，或者按分类浏览目录。搜索会匹配工具名称、关键词和分类，所以 "base64"、"encode" 和 "encoding" 都会到同一个页面。',
      },
      {
        title: '粘贴你的输入',
        body: '每个工具都有并排的输入区和输出区。在手机上它们会上下堆叠：先输入，再结果。',
      },
      {
        title: '看结果，或者看错误',
        body: '当一个值无法处理时，工具会说明原因，能定位的还会给出行号和列号。它不会给出一个看起来合理的猜测。',
      },
      {
        title: '复制你需要的内容',
        body: '每个输出旁边都有复制按钮。什么都不保存，所以关掉标签页之前先复制结果。',
      },
    ],
    localTitle: '哪些在本地运行，哪些不是',
    localBody1a: '每个工具都是运行在你眼前这个页面里的 JavaScript。格式化 JSON 用的是',
    localBody1b: '和',
    localBody1c:
      '，哈希用的是浏览器的 Web Crypto API，正则测试跑在 Web Worker 里，所以一个很慢的模式也不会卡住页面。这些都不需要服务器，所以都不会把你的输入发出去。',
    localBody2:
      '你不必只凭这句话相信。打开浏览器的开发者工具，切到 Network 面板，然后用一个本地工具：你不会看到任何携带你输入的请求。网站只加载自己的文件，别的什么都没有。',
    localBody3a:
      '五个网络工具是例外，因为浏览器自己无法做 DNS 查询、读取别的网站的响应头，也无法建立 TLS 连接：DNS Lookup、IP Lookup、HTTP Headers Checker、SSL/TLS Certificate Checker 和 My Public IP。它们各自向',
    localBody3b:
      '下的一个 DevLune 接口发送一次查询，接口会校验输入、拒绝私有和内部地址，不记录日志，也不保留查询副本。每个这类工具的页面都会写明它连接的服务以及发送了什么。',
    localBody4a:
      '网站唯一保存的数据都在你自己的浏览器里：主题、收藏，以及一小段最近打开的工具列表。你随时可以在工具目录里清除它们。',
    localBody4b: '有完整说明。',
    shortcutsTitle: '键盘快捷键',
    shortcutsKeys: '按键',
    shortcutsAction: '操作',
    shortcuts: [
      { keys: 'Ctrl K / ⌘ K', action: '在网站任何位置打开工具搜索' },
      { keys: '↑ / ↓', action: '在搜索结果中移动' },
      { keys: 'Enter', action: '打开选中的工具' },
      { keys: 'Esc', action: '关闭搜索对话框' },
    ],
    shortcutsNote: '快捷键作用于搜索对话框。在手机上，顶部的搜索按钮会打开同一个对话框。',
    contributeTitle: '添加工具或报告问题',
    contributeBody1:
      'DevLune 以 MIT 许可开源。如果你每天使用的工具缺失，提交一个 issue，说明它能替代的任务以及你现在用什么。如果有东西坏了，请附上输入（不敏感的话）、你期望的结果、实际发生的情况和你的浏览器。',
    contributeBody2a: '欢迎 pull request。新工具需要把逻辑放在',
    contributeBody2b: '，带上单元测试，在工具注册表里加一条，再写一份使用指南。',
    contributeBody2c: '里有具体步骤。',
    contributionGuide: '贡献指南',
    openIssue: '提交 issue',
    reportVulnerability: '报告漏洞',
    startTitle: '从这里开始',
    changedTitle: '变更内容',
    changedBody1: '每个版本都记录在',
    changedBody2: '，说明与 GitHub 发布中的一致。',
    changelogLink: '更新日志页面',
  },

  notFound: {
    seoTitle: '找不到页面',
    seoDescription: '你要找的页面在 DevLune 上不存在。',
    title: '这个页面不存在',
    body: '链接可能已经过期。工具目录里有现在所有可用的内容。',
    browseTools: '浏览工具',
    home: '首页',
  },

  legal: {
    englishOnly: '本页仅以英文发布，以英文文本为准。',
  },

  common: {
    copy: '复制',
    copied: '已复制',
    copyFailed: '失败',
    output: '输出',
    outputEmpty: '输出会显示在这里。',
  },
};
