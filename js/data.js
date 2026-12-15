/**
 * ============================================================
 * 个人网站核心配置文件（只需修改这里即可更新全站内容）
 * ============================================================
 * 提示：
 * 1. 默认显示中文（zh），右上角支持一键切换英文（en）。
 * 2. 想换头像：把你的照片放进 assets 文件夹（例如 assets/avatar.jpg），
 *    然后把下方 avatar 改成 "./assets/avatar.jpg" 即可。
 * 3. 以后做出 AI 作品后，直接往 projects 数组里添加或修改即可！
 */

window.SITE_DATA = {
  // 默认语言：'zh'（中文）或 'en'（英文）
  defaultLang: 'zh',

  // 默认主题：'light'（动漫日间清新浅色）或 'dark'（二次元星空深色）
  defaultTheme: 'light',

  // 头像路径（支持本地图片如 './assets/avatar.jpg' 或网络图片链接）
  avatar: './assets/avatar.jpg',

  // 个人联系方式与社交链接（不想显示的项直接把 url 留空 '' 即可自动隐藏）
  contact: {
    email: 'jiege070225@gmail.com',
    emails: [
      { labelZh: 'Gmail 邮箱', labelEn: 'Gmail', value: 'jiege070225@gmail.com' },
      { labelZh: 'QQ 邮箱', labelEn: 'QQ Mail', value: '484153351@qq.com' },
    ],
    wechatId: 'ang-89757',
    // 如果你有微信二维码图片，放到 assets/wechat-qr.png 后填 './assets/wechat-qr.png'
    wechatQr: '',
    socials: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/jiege070225-spec' },
      { id: 'wechat', label: '微信', url: '#wechat', isWechatModal: true },
      { id: 'mail', label: '邮箱', url: 'mailto:jiege070225@gmail.com' },
      // 以后如果有其他社交账号，取消下面对应行的注释并填上链接即可：
      // { id: 'xiaohongshu', label: '小红书', url: 'https://www.xiaohongshu.com/user/profile/...' },
      // { id: 'jike', label: '即刻', url: 'https://web.okjike.com/u/...' },
      // { id: 'x', label: 'X / Twitter', url: 'https://x.com/...' },
    ],
  },

  // 双语文案与内容数据
  i18n: {
    zh: {
      meta: {
        title: '杰哥 · 大三在读 / AI 学习者',
        description: '杰哥（jiege）的个人主页，大三 AI 学习者，记录 AI 学习路线、思考笔记与实践中的小作品。',
      },
      banner: {
        text: 'This site is also available in English.',
        action: '切换英文',
      },
      nav: {
        brand: 'jiege',
        items: [
          { label: '关于', href: '#about' },
          { label: '探索与作品', href: '#projects' },
          { label: '学习笔记', href: '#notes' },
          { label: '联系我', href: '#contact', isContactModal: true },
        ],
        langToggle: 'EN',
      },
      hero: {
        name: '杰哥',
        role: 'JUNIOR STUDENT · AI LEARNER',
        motto: '保持好奇，记录探索 AI 的每一步。',
        statusBadge: '大三在读 · AI 学习与探索中',
        aboutHeading: '关于我',
        aboutParagraphs: [
          '你好，我是杰哥（jiege），一名大三在读的 AI 学习者，对人工智能应用、创意工具和独立开发充满好奇。',
          '我相信最好的学习方式不是只收藏教程，而是边学边记录、边做边分享。这个小站是我的个人空间——用来沉淀我的 AI 学习笔记、常用工具整理，以及接下来诞生的每一个实践项目。',
          '目前正在系统学习 Prompt 工程、Python 与 AI 辅助开发。如果你也对 AI 感兴趣，欢迎随时找我交流、一起进步！',
        ],
        aboutCta: '先看看我的学习笔记',
        aboutCtaHref: '#notes',
      },
      projects: {
        heading: '探索与作品',
        subtitle: '每一份认真完成的小尝试与沉淀，都值得被记录。',
        emptyText: '这个分类下暂时还没有内容，敬请期待。',
        filters: [
          { key: 'all', label: '全部' },
          { key: 'done', label: '已完成' },
          { key: 'learning', label: '进行中' },
          { key: 'planned', label: '计划中' },
        ],
        items: [
          {
            id: 'rag-pdf-assistant',
            name: 'RAG PDF 问答助手',
            summary: '基于 Streamlit、TF-IDF 检索与 DeepSeek 大模型打造的 PDF 检索增强问答工具，已部署上线支持直接在线体验。',
            icon: 'cpu',
            accent: 'violet',
            statusKey: 'done',
            statusLabel: '可在线体验',
            tags: ['RAG', 'DeepSeek', 'Streamlit', 'Python'],
            url: 'https://rag-pdf-assistant-5kwcddxgxcag2qghzd9kth.streamlit.app',
            repoUrl: 'https://github.com/jiege070225-spec/rag-pdf-assistant',
            detail:
              '支持上传 PDF 文档并进行语义切分、TF-IDF 相关性检索，结合 DeepSeek 大模型生成带上下文依据的精准回答。现已免费部署到 Streamlit Cloud，点击下方「在线体验」即可直接试用，也欢迎查看 GitHub 源码。',
          },
          {
            id: 'personal-site',
            name: '我的个人网站',
            summary: '纯静态搭建的动漫风个人主页，支持深浅色切换与中英双语，用于沉淀作品与 AI 学习笔记。',
            icon: 'globe',
            accent: 'amber',
            statusKey: 'done',
            statusLabel: '已完成',
            tags: ['HTML/CSS', '个人主页', '持续迭代'],
            url: 'https://github.com/jiege070225-spec/my-portfolio',
            detail:
              '轻量化纯静态结构，不依赖复杂框架，改一个配置文件就能更新全站内容。接下来我会把学到的 AI 知识、工具清单和实践小项目都沉淀在这里。',
          },
          {
            id: 'ai-roadmap',
            name: 'AI 学习路线整理',
            summary: '整理适合在校生的 AI 实践路径：从大模型原理、Prompt 工程到用 AI 打造实用小工具。',
            icon: 'compass',
            accent: 'blue',
            statusKey: 'learning',
            statusLabel: '持续更新',
            tags: ['学习路线', 'AI', '方法论'],
            url: '',
            detail:
              '阶段 1：深入掌握主流大模型与 Prompt 结构；阶段 2：结合 AI 编程助手完成网页与实用脚本；阶段 3：掌握 Python 与模型 API 调用；阶段 4：独立上线解决身边真实痛点的 AI 小应用。',
          },
          {
            id: 'prompt-notebook',
            name: 'Prompt 提示词卡片库',
            summary: '收集日常学习、写论文、学英语、读代码时真正好用的提示词模板与复盘。',
            icon: 'sparkles',
            accent: 'emerald',
            statusKey: 'learning',
            statusLabel: '整理中',
            tags: ['Prompt', '效率', '笔记'],
            url: '',
            detail:
              '不追求收藏几百条用不上的提示词，只记录我在日常学习和项目实践里反复验证过、真正省时间的精选核心模板。',
          },
        ],
      },
      notes: {
        heading: '学习笔记',
        subtitle: '写下思考、踩坑和阶段复盘，让学习与成长有迹可循。',
        readLabel: '阅读全文',
        items: [
          {
            id: 'note-1',
            date: '2026-12-15',
            tag: '起点',
            readTime: '3 分钟阅读',
            title: '作为一名 AI 学习者，为什么我先做了一个个人网站？',
            excerpt: '拥有一块属于自己的数字自留地，能把碎片化的学习沉淀成看得见的成果，倒逼自己持续输出。',
            content: [
              '刚开始系统学习 AI 时，很容易陷入“收藏了很多教程，但自己什么也没留下”的状态。',
              '后来我看到不少独立开发者和 AI 学习者都有一个干净的个人网站：它不一定要挂满庞大复杂的产品，更像一本公开的成长日志，记录思考、实验与迭代的真实轨迹。',
              '于是我决定先把这个精简版的个人网站上线。它目前包含「关于我」「探索与作品」「学习笔记」三个板块，等我做出新的 AI 小工具，就会第一时间更新到首页。',
              '别等一切都完美了再开始——把今天学到的一点点整理出来，就已经是最好的进步。',
            ],
          },
          {
            id: 'note-2',
            date: '2026-12-10',
            tag: '计划',
            readTime: '4 分钟阅读',
            title: '我的 90 天 AI 学习计划：少囤课，多动手',
            excerpt: '把庞杂的 AI 知识拆成三个可执行的小阶段：用起来、连起来、做出来。',
            content: [
              'AI 领域每天都有 Agent、RAG、MCP、多模态等新概念，如果只刷资讯很容易迷失方向。',
              '为了保持清晰节奏，我给自己定了三个简单直接的小阶段：',
              '1. 先用熟（第 1 个月）：把 AI 深度融入大三日常——读文献、学编程、拆解难题，同时养成记录 Prompt 复盘的习惯。',
              '2. 再动手（第 2 个月）：借助 AI 编程工具练习网页与 Python 实践，能够顺畅读懂代码结构、自主改功能并上线部署。',
              '3. 做应用（第 3 个月）：调用真实的大模型 API，做出哪怕轻量但别人也能直接访问使用的 AI 小工具。',
            ],
          },
          {
            id: 'note-3',
            date: '2026-12-05',
            tag: '工具',
            readTime: '2 分钟阅读',
            title: '学生党友好的免费建站与部署清单',
            excerpt: '纯静态 HTML + CSS + JS 搭配 GitHub Pages、Cloudflare Pages 或 Vercel，轻松拥有长期可访问的个人网站。',
            content: [
              '对个人主页来说，最重要的是“改起来简单、部署成本低、打开速度快”。',
              '纯静态页面只要一个文件夹就能跑起来：把内容都放在 js/data.js 里，平时更新笔记或新增作品，完全不用碰复杂的构建命令。',
              '部署方面，把文件夹上传到 GitHub 仓库，再连上 GitHub Pages、Vercel 或 Cloudflare Pages，几分钟就能生成一个全球可访问的 HTTPS 链接，以后买个自定义域名也能一键绑定。',
            ],
          },
        ],
      },
      footer: {
        motto: '保持好奇，记录探索 AI 的每一步。',
        columns: [
          {
            title: '站内导航',
            links: [
              { label: '关于我', href: '#about' },
              { label: '探索与作品', href: '#projects' },
              { label: '学习笔记', href: '#notes' },
            ],
          },
          {
            title: '当前关注',
            links: [
              { label: 'Prompt 工程', href: '#projects' },
              { label: 'AI 辅助编程', href: '#projects' },
              { label: 'Python 实践', href: '#notes' },
            ],
          },
          {
            title: '交流方式',
            links: [
              { label: 'GitHub：jiege070225-spec', href: 'https://github.com/jiege070225-spec' },
              { label: '微信：ang-89757', href: '#wechat', isWechatModal: true },
              { label: 'Gmail：jiege070225@gmail.com', href: 'mailto:jiege070225@gmail.com' },
              { label: 'QQ 邮箱：484153351@qq.com', href: 'mailto:484153351@qq.com' },
            ],
          },
        ],
        badge: 'Built with ❤️ by jiege',
        copyright: '© 2026 杰哥 · 持续学习中',
      },
      modals: {
        contactTitle: '联系杰哥 / 一起学 AI',
        contactSubtitle: '如果你也对 AI 感兴趣，或有想法和经验愿意交流，欢迎随时联系我。',
        wechatLabel: '微信号',
        emailLabel: '电子邮箱',
        copyBtn: '复制',
        copiedBtn: '已复制',
        qrHint: '在 js/data.js 中填入你的微信二维码图片路径即可在此展示',
        closeLabel: '关闭',
        openLink: '在线体验',
        sourceLink: 'GitHub 源码',
        visitRepo: '访问项目',
        inProgressTip: '该项目仍在完善 / 构思阶段，完成后将更新访问链接。',
      },
    },

    en: {
      meta: {
        title: 'jiege · Junior Student & AI Learner',
        description: 'Personal website of jiege — a junior university student and AI learner sharing notes, roadmaps, and hands-on experiments.',
      },
      banner: {
        text: '当前页面提供中文版本。',
        action: '切换中文',
      },
      nav: {
        brand: 'jiege',
        items: [
          { label: 'About', href: '#about' },
          { label: 'Building', href: '#projects' },
          { label: 'Notes', href: '#notes' },
          { label: 'Contact', href: '#contact', isContactModal: true },
        ],
        langToggle: '中文',
      },
      hero: {
        name: 'jiege',
        role: 'JUNIOR STUDENT · AI LEARNER',
        motto: 'Stay curious, documenting every step with AI.',
        statusBadge: 'Junior Year · Exploring & Learning AI',
        aboutHeading: 'About Me',
        aboutParagraphs: [
          "Hi, I'm jiege — a junior university student and AI learner fascinated by artificial intelligence, creative tools, and indie building.",
          'I believe the best way to grow is to learn and build in public rather than endlessly bookmarking tutorials. This site is my personal corner for AI study notes, useful tools, and upcoming hands-on projects.',
          "Right now I'm diving into prompt engineering, Python, and AI-assisted development. Feel free to say hi if you're exploring AI too!",
        ],
        aboutCta: 'Read my learning notes',
        aboutCtaHref: '#notes',
      },
      projects: {
        heading: 'Learning & Building',
        subtitle: 'Honest milestones, curated notes, and hands-on experiments in progress.',
        emptyText: 'Nothing in this category yet—stay tuned.',
        filters: [
          { key: 'all', label: 'All' },
          { key: 'done', label: 'Shipped' },
          { key: 'learning', label: 'In Progress' },
          { key: 'planned', label: 'Planned' },
        ],
        items: [
          {
            id: 'rag-pdf-assistant',
            name: 'RAG PDF Assistant',
            summary: 'PDF retrieval-augmented Q&A app built with Streamlit, TF-IDF, and DeepSeek—live online and ready to try.',
            icon: 'cpu',
            accent: 'violet',
            statusKey: 'done',
            statusLabel: 'Live Demo',
            tags: ['RAG', 'DeepSeek', 'Streamlit', 'Python'],
            url: 'https://rag-pdf-assistant-5kwcddxgxcag2qghzd9kth.streamlit.app',
            repoUrl: 'https://github.com/jiege070225-spec/rag-pdf-assistant',
            detail:
              'Upload PDF documents, retrieve relevant chunks using TF-IDF, and generate grounded answers powered by DeepSeek. Deployed on Streamlit Cloud—try the live demo or explore the source code on GitHub.',
          },
          {
            id: 'personal-site',
            name: 'My Personal Website',
            summary: 'A lightweight static anime-styled personal site with dark/light mode and bilingual support.',
            icon: 'globe',
            accent: 'amber',
            statusKey: 'done',
            statusLabel: 'Shipped',
            tags: ['HTML/CSS', 'Homepage', 'Iterating'],
            url: 'https://github.com/jiege070225-spec/my-portfolio',
            detail:
              'Built as a clean, zero-dependency personal home. All content lives in one config file so I can easily add new notes and projects as I grow.',
          },
          {
            id: 'ai-roadmap',
            name: 'AI Learning Roadmap',
            summary: 'A practical student roadmap covering LLM concepts, prompt engineering, and building AI utilities.',
            icon: 'compass',
            accent: 'blue',
            statusKey: 'learning',
            statusLabel: 'Updating',
            tags: ['Roadmap', 'AI', 'Practice'],
            url: '',
            detail:
              'Phase 1: LLM concepts & prompting; Phase 2: AI-assisted web & scripting practice; Phase 3: Python & API integration; Phase 4: Ship a lightweight AI tool solving a real everyday need.',
          },
          {
            id: 'prompt-notebook',
            name: 'Prompt Playbook',
            summary: 'Battle-tested prompts I actually use for studying, summarizing papers, reading code, and writing.',
            icon: 'sparkles',
            accent: 'emerald',
            statusKey: 'learning',
            statusLabel: 'Curating',
            tags: ['Prompt', 'Workflow', 'Notes'],
            url: '',
            detail:
              'Instead of hoarding hundreds of unused prompts, I only keep the core templates that genuinely save time during daily study and coding.',
          },
        ],
      },
      notes: {
        heading: 'Learning Notes',
        subtitle: 'Reflections, small wins, and honest notes along the AI learning journey.',
        readLabel: 'Read note',
        items: [
          {
            id: 'note-1',
            date: '2026-12-15',
            tag: 'Start',
            readTime: '3 min read',
            title: 'Why I Built a Personal Website as an AI Learner',
            excerpt: 'Having a small corner on the internet turns passive tutorial watching into visible, motivating progress.',
            content: [
              'When diving into AI, it is easy to collect dozens of tutorials without creating anything tangible.',
              'Clean indie personal websites inspired me: a site does not need a wall of huge products—it can simply be an honest public log of ideas, notes, and steady iteration.',
              'So I launched this lightweight static site with three sections: About, Learning & Building, and Notes. Whenever I ship a new AI tool, it will go right on the homepage.',
              "Don't wait until everything feels perfect—sharing today's step is already meaningful progress.",
            ],
          },
          {
            id: 'note-2',
            date: '2026-12-10',
            tag: 'Plan',
            readTime: '4 min read',
            title: 'My 90-Day AI Study Plan: Less Watching, More Building',
            excerpt: 'Breaking down fast-moving AI topics into three practical steps: use it, wire it, ship it.',
            content: [
              'With Agents, RAG, MCP, and multimodal models evolving every week, it is easy to feel scattered.',
              'To stay focused, I broke my next 90 days into three simple stages:',
              '1. Use deeply (Month 1): Bring AI into daily coursework, reading, and coding while documenting effective prompts.',
              '2. Build hands-on (Month 2): Practice web and Python projects with AI coding assistants until I can tweak features and deploy confidently.',
              '3. Ship an API tool (Month 3): Call a real LLM API and publish a small, genuinely useful AI tool online.',
            ],
          },
          {
            id: 'note-3',
            date: '2026-12-05',
            tag: 'Tools',
            readTime: '2 min read',
            title: 'My Free Static Website & Deployment Stack',
            excerpt: 'Plain HTML, CSS, and JS paired with GitHub Pages or Vercel gives students a fast, free home on the web.',
            content: [
              'For a personal site, simplicity, zero hosting cost, and fast load times matter most.',
              'With plain static files and a single js/data.js config file, updating a note or adding a future project takes seconds without touching build tools.',
              'Uploading the folder to GitHub and connecting GitHub Pages, Vercel, or Cloudflare Pages gives a live HTTPS link for free.',
            ],
          },
        ],
      },
      footer: {
        motto: 'Stay curious, documenting every step with AI.',
        columns: [
          {
            title: 'Navigation',
            links: [
              { label: 'About', href: '#about' },
              { label: 'Building', href: '#projects' },
              { label: 'Notes', href: '#notes' },
            ],
          },
          {
            title: 'Currently Exploring',
            links: [
              { label: 'Prompt Engineering', href: '#projects' },
              { label: 'AI-Assisted Coding', href: '#projects' },
              { label: 'Python Practice', href: '#notes' },
            ],
          },
          {
            title: 'Connect',
            links: [
              { label: 'GitHub: jiege070225-spec', href: 'https://github.com/jiege070225-spec' },
              { label: 'WeChat: ang-89757', href: '#wechat', isWechatModal: true },
              { label: 'jiege070225@gmail.com', href: 'mailto:jiege070225@gmail.com' },
              { label: '484153351@qq.com', href: 'mailto:484153351@qq.com' },
            ],
          },
        ],
        badge: 'Built with ❤️ by jiege',
        copyright: '© 2026 jiege · Learning in Public',
      },
      modals: {
        contactTitle: 'Say Hello to jiege',
        contactSubtitle: 'Always happy to connect with fellow students, AI learners, and builders.',
        wechatLabel: 'WeChat ID',
        emailLabel: 'Email',
        copyBtn: 'Copy',
        copiedBtn: 'Copied',
        qrHint: 'Add your WeChat QR image path in js/data.js to display it here',
        closeLabel: 'Close',
        openLink: 'Live Demo',
        sourceLink: 'GitHub Source',
        visitRepo: 'Visit Project',
        inProgressTip: 'This project is currently in progress. A live link will be added once shipped.',
      },
    },
  },
};
