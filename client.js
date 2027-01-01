window.__ModuleLoader__.load({
  id: 'dsh-view-selection',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'design-style-picker';
    const PACKAGE_NAME = 'dsh-view-selection';
    const PANEL_ID = PACKAGE_NAME + ':design-style-picker';
    const RAW_BASE = 'https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/';
    const CONTENT_ENDPOINT = '/design-style-picker/content?slug=';
    const CATALOG_ZH_ENDPOINT = '/design-style-picker/catalog-zh';

    /** Category order and localized labels. The Chinese labels match the source README. */
    const STYLE_CATEGORIES = [
      { key: 'ai', zh: 'AI 与 LLM', en: 'AI & LLM' },
      { key: 'dev', zh: '开发者工具与 IDE', en: 'Developer Tools & IDE' },
      { key: 'backend', zh: '后端、数据库与 DevOps', en: 'Backend, Databases & DevOps' },
      { key: 'saas', zh: '效率与 SaaS', en: 'Productivity & SaaS' },
      { key: 'design', zh: '设计与创意工具', en: 'Design & Creative Tools' },
      { key: 'fintech', zh: '金融科技与加密', en: 'Fintech & Crypto' },
      { key: 'ecommerce', zh: '电商与零售', en: 'E-commerce & Retail' },
      { key: 'media', zh: '媒体与消费科技', en: 'Media & Consumer Tech' },
      { key: 'enterprise', zh: '企业与咨询', en: 'Enterprise & Consulting' },
      { key: 'auto', zh: '汽车', en: 'Automotive' },
      { key: 'retro', zh: '复古网页', en: 'Retro Web' },
      { key: 'other', zh: '其他', en: 'Other' },
    ];

    /**
     * All 134 styles from VoltAgent/awesome-design-md (branch main), in README order.
     * Tuple shape: [categoryKey, displayName, slug, description].
     */
    const RAW_STYLES = [
      // AI 与 LLM (23)
      ['ai', 'Anthropic', 'anthropic', 'AI safety lab. Warm ivory paper, sans lead-ins running into serif sentences, oat-toned pills'],
      ['ai', 'Character.AI', 'character', 'AI companion chat. Quiet zinc-grey shell, single near-black pill CTA, floating sign-up card'],
      ['ai', 'Claude', 'claude', "Anthropic's AI assistant. Warm terracotta accent, clean editorial layout"],
      ['ai', 'Cohere', 'cohere', 'Enterprise AI platform. Vibrant gradients, data-rich dashboard aesthetic'],
      ['ai', 'DeepSeek', 'deepseek', 'Open-weight LLM lab. Glass prompt box in a pale blue sky, thin Montserrat headlines'],
      ['ai', 'ElevenLabs', 'elevenlabs', 'AI voice platform. Dark cinematic UI, audio-waveform aesthetics'],
      ['ai', 'Gemini', 'gemini', "Google's AI assistant. Warm off-white chat shell, floating prompt pill, soft sky-blue glow"],
      ['ai', 'Hugging Face', 'huggingface', 'AI model hub. Developer-dense white hub, black pill buttons, IBM Plex Mono repo names'],
      ['ai', 'Jobright', 'jobright', 'AI job-hunting platform. Spring-mint green, black pill buttons, condensed Titillium headlines'],
      ['ai', 'LangChain', 'langchain', 'Agent engineering platform. Near-black canvas lit in ice blue, ultra-light headlines, monospaced UI voice'],
      ['ai', 'Midjourney', 'midjourney', 'AI image generation. Midnight-indigo landing in JetBrains Mono, glass pill buttons, near-white app shell'],
      ['ai', 'Minimax', 'minimax', 'AI model provider. Bold dark interface with neon accents'],
      ['ai', 'Mistral AI', 'mistral.ai', 'Open-weight LLM provider. French-engineered minimalism, purple-toned'],
      ['ai', 'Ollama', 'ollama', 'Run LLMs locally. Terminal-first, monochrome simplicity'],
      ['ai', 'OpenAI', 'openai', 'AI research and products. Editorial near-monochrome stage, black ink on paper white, full-bleed imagery'],
      ['ai', 'OpenCode AI', 'opencode.ai', 'AI coding platform. Developer-centric dark theme'],
      ['ai', 'Perplexity', 'perplexity', 'AI answer engine. Near-white app shell, teal-navy ink instead of black, translucent tonal fills'],
      ['ai', 'Replicate', 'replicate', 'Run ML models via API. Clean white canvas, code-forward'],
      ['ai', 'Runway', 'runwayml', 'AI creative-tools platform with an editorial film-festival aesthetic: cinematic dark heroes, paper-white reading bands, single proprietary sans, and pure black pill CTAs'],
      ['ai', 'Together AI', 'together.ai', 'Open-source AI infrastructure. Technical, blueprint-style design'],
      ['ai', 'v0', 'v0', 'AI app builder. Near-monochrome off-white canvas, single prompt box, tightly tracked Geist headlines'],
      ['ai', 'VoltAgent', 'voltagent', 'AI agent framework. Void-black canvas, emerald accent, terminal-native'],
      ['ai', 'xAI', 'x.ai', "Elon Musk's AI lab. Stark monochrome, futuristic minimalism"],

      // 开发者工具与 IDE (18)
      ['dev', 'Bitbucket', 'bitbucket', 'Git code hosting. One saturated Atlassian blue, Charlie Display headlines, pill CTAs, angled color bands'],
      ['dev', 'Cursor', 'cursor', 'AI-first code editor. Sleek dark interface, gradient accents'],
      ['dev', 'Expo', 'expo', 'React Native platform. Dark theme, tight letter-spacing, code-centric'],
      ['dev', 'GitHub', 'github', 'Code hosting platform. Graph-paper grid framing, light and pure-black themes, Mona Sans headlines'],
      ['dev', 'GitLab', 'gitlab', 'DevSecOps platform. Square-cornered graphite and paper-white bands, GitLab Sans, gradient accents'],
      ['dev', 'Jenkins', 'jenkins', 'Open-source automation server. Document-first white pages, charcoal top bar, cerulean footer'],
      ['dev', 'Lovable', 'lovable', 'AI full-stack builder. Playful gradients, friendly dev aesthetic'],
      ['dev', 'Nuxt', 'nuxt', 'Vue framework. Dark-native neutrals, Outfit display type, single mint-green accent'],
      ['dev', 'Raycast', 'raycast', 'Productivity launcher. Sleek dark chrome, vibrant gradient accents'],
      ['dev', 'Replit', 'replit', 'AI app builder and IDE. Warm cream canvas, glowing prompt box, orange actions, peach bento tiles'],
      ['dev', 'Retool', 'retool', 'Internal-tools builder. Warm charcoal and bone, light Saans headlines, bone pill buttons, hairline grids'],
      ['dev', 'Storybook', 'storybook', 'UI component workshop. Midnight-navy home with pink and blue glows, bright white catalog pages'],
      ['dev', 'Superhuman', 'superhuman', 'Fast email client. Premium dark UI, keyboard-first, purple glow'],
      ['dev', 'Svelte', 'svelte', 'Web framework. Editorial near-white paper, DM Serif Display headlines, manual-like reading pages'],
      ['dev', 'Tailwind CSS', 'tailwindcss', 'Utility-first CSS framework. White drafting sheet with faint rules, huge tight Inter headlines'],
      ['dev', 'Vercel', 'vercel', 'Frontend deployment platform. Black and white precision, Geist font'],
      ['dev', 'Vite', 'vite', 'Frontend build tool. Dark hairline-ruled cells, grainy electric-violet texture'],
      ['dev', 'Warp', 'warp', 'Modern terminal. Dark IDE-like interface, block-based command UI'],

      // 后端、数据库与 DevOps (18)
      ['backend', 'Algolia', 'algolia', 'Search and discovery API. Midnight-navy bands, tightly tracked Sora headlines, electric-blue gradient CTAs'],
      ['backend', 'CircleCI', 'circleci', 'CI/CD platform. Cool-grey bands with deep navy panels, light Inter headlines'],
      ['backend', 'ClickHouse', 'clickhouse', 'Fast analytics database. Yellow-accented, technical documentation style'],
      ['backend', 'Composio', 'composio', 'Tool integration platform. Modern dark with colorful integration icons'],
      ['backend', 'Databricks', 'databricks', 'Data and AI platform. White and warm-stone bands, deep navy-teal sections, DM Sans and DM Mono'],
      ['backend', 'Docker', 'docker', 'Container platform. Warm off-white with near-black and electric-blue bands, GT Planar type'],
      ['backend', 'HashiCorp', 'hashicorp', 'Infrastructure automation. Enterprise-clean, black and white'],
      ['backend', 'Mixpanel', 'mixpanel', 'Product analytics. Pale hairline-ruled pages, Garnett type, prismatic violet-to-coral glow'],
      ['backend', 'MongoDB', 'mongodb', 'Document database. Green leaf branding, developer documentation focus'],
      ['backend', 'Netlify', 'netlify', 'Web deployment platform. Large rounded white stages, tight Systemia headlines, electric-cyan pill'],
      ['backend', 'Oracle', 'oracle', 'Enterprise cloud and database software. Warm neutral ladder, charcoal-only actions, red saved for the wordmark'],
      ['backend', 'PlanetScale', 'planetscale', 'Serverless database. Plain-text manual look, single 16px monospace size, ASCII diagrams'],
      ['backend', 'PostHog', 'posthog', 'Product analytics. Playful hedgehog branding, developer-friendly dark UI'],
      ['backend', 'Prisma', 'prisma', 'TypeScript ORM and database. Soft white cards on paper grain, near-black pills, Sora display'],
      ['backend', 'Sanity', 'sanity', 'Headless content platform with a dark-first editorial marketing surface: 112px display type, IBM Plex Mono technical eyebrows, and a single coral-red accent reserved for the highest-priority CTA'],
      ['backend', 'Sentry', 'sentry', 'Error monitoring. Dark dashboard, data-dense, pink-purple accent'],
      ['backend', 'Snowflake', 'snowflake', 'Data cloud. White and cool-grey bands, one sky-blue action color, heavy Texta display type'],
      ['backend', 'Supabase', 'supabase', 'Open-source Firebase alternative. Dark emerald theme, code-first'],

      // 效率与 SaaS (15)
      ['saas', 'Arc', 'arc', 'Web browser. Single-page farewell letter, handwritten signature band, soft Exposure serif'],
      ['saas', 'Basecamp', 'basecamp', 'Project management. Document-like pages on rotating pastel canvases, yellow marker highlights'],
      ['saas', 'Cal.com', 'cal', 'Open-source scheduling. Clean neutral UI, developer-oriented simplicity'],
      ['saas', 'Gamma', 'gamma', 'AI presentations. Starry navy night to bright sky gradients, rounded ES Build display type'],
      ['saas', 'GitBook', 'gitbook', 'Documentation platform. Paper-white pages, warm near-black pills, hot-orange headline highlight'],
      ['saas', 'Intercom', 'intercom', 'Customer messaging. Friendly blue palette, conversational UI patterns'],
      ['saas', 'Linear', 'linear.app', 'Project management for engineers. Ultra-minimal, precise, purple accent'],
      ['saas', 'Loom', 'loom', 'Async video messaging. Crisp white paper, confident cobalt blue, pillowy rounded surfaces'],
      ['saas', 'Mintlify', 'mintlify', 'Documentation platform. Clean, green-accented, reading-optimized'],
      ['saas', 'monday.com', 'monday', 'Work OS. Heavy Poppins display, electric-indigo CTA, multi-status accent palette'],
      ['saas', 'Notion', 'notion', 'All-in-one workspace. Warm minimalism, serif headings, soft surfaces'],
      ['saas', 'Resend', 'resend', 'Email API for developers. Minimal dark theme, monospace accents'],
      ['saas', 'SAP', 'sap', 'Enterprise business software. White canvas, flat blue bands, application-frame chrome'],
      ['saas', 'Todoist', 'todoist', 'Task manager. Warm off-white page, Graphik headlines, single tactile red action'],
      ['saas', 'Zapier', 'zapier', 'Automation platform. Warm orange, friendly illustration-driven'],

      // 设计与创意工具 (8)
      ['design', 'Airtable', 'airtable', 'Spreadsheet-database hybrid. Colorful, friendly, structured data aesthetic'],
      ['design', 'Clay', 'clay', 'Creative agency. Organic shapes, soft gradients, art-directed layout'],
      ['design', 'Dribbble', 'dribbble', 'Designer showcase and hiring. Gallery-first white pages, Mona Sans, near-black pills, pink accents'],
      ['design', 'Figma', 'figma', 'Collaborative design tool. Vibrant multi-color, playful yet professional'],
      ['design', 'Framer', 'framer', 'Website builder. Bold black and blue, motion-first, design-forward'],
      ['design', 'Miro', 'miro', 'Visual collaboration. Bright yellow accent, infinite canvas aesthetic'],
      ['design', 'Sketch', 'sketch', 'Mac design tool. Reckless serif over Inter, soft grey canvases, glossy black pills with pastel halos'],
      ['design', 'Webflow', 'webflow', 'Visual web builder. Blue-accented, polished marketing site aesthetic'],

      // 金融科技与加密 (13)
      ['fintech', 'Binance', 'binance', 'Crypto exchange. Bold Binance Yellow on monochrome, trading-floor urgency'],
      ['fintech', 'Chase', 'chase', 'Consumer banking. Saturated Chase Blue, separate account-opening green, Open Sans throughout'],
      ['fintech', 'Coinbase', 'coinbase', 'Crypto exchange. Clean blue identity, trust-focused, institutional feel'],
      ['fintech', 'Kraken', 'kraken', 'Crypto trading platform. Purple-accented dark UI, data-dense dashboards'],
      ['fintech', 'Mastercard', 'mastercard', 'Global payments network. Warm cream canvas, orbital pill shapes, editorial warmth'],
      ['fintech', 'Mercury', 'mercury', 'Startup banking platform. Ink-violet night world, indigo action pill, light custom sans'],
      ['fintech', 'NerdWallet', 'nerdwallet', 'Personal finance comparison platform. Deep spruce green, mint washes, near-square corners'],
      ['fintech', 'PayPal', 'paypal', 'Digital payments. Monochrome-first, colossal weight-900 headlines, full-bleed color moments'],
      ['fintech', 'Ramp', 'ramp', 'Spend management. Near-monochrome white and stone, one grotesque face, acid-lime primary'],
      ['fintech', 'Revolut', 'revolut', 'Digital banking. Sleek dark interface, gradient cards, fintech precision'],
      ['fintech', 'Square', 'squareup', 'Commerce platform. High-contrast display serif, geometric sans, Square Blue pill CTAs'],
      ['fintech', 'Stripe', 'stripe', 'Payment infrastructure. Signature purple gradients, weight-300 elegance'],
      ['fintech', 'Wise', 'wise', 'International money transfer. Bright green accent, friendly and clear'],

      // 电商与零售 (7)
      ['ecommerce', 'Airbnb', 'airbnb', 'Travel marketplace. Warm coral accent, photography-driven, rounded UI'],
      ['ecommerce', 'Meta', 'meta', 'Tech retail store. Photography-first, binary light/dark surfaces, Meta Blue CTAs'],
      ['ecommerce', 'mydealz', 'mydealz', 'German deals community. Dense white-card feed, hot and cold voting pill, brand green'],
      ['ecommerce', 'Nike', 'nike', 'Athletic retail. Monochrome UI, massive uppercase Futura, full-bleed photography'],
      ['ecommerce', 'Saint Laurent', 'ysl', 'Luxury fashion house. Severe black-on-white storefront, small uppercase Helvetica, square corners'],
      ['ecommerce', 'Shopify', 'shopify', 'E-commerce platform. Dark-first cinematic, neon green accent, ultra-light display type'],
      ['ecommerce', 'Starbucks', 'starbucks', 'Coffee retail flagship. Four-tier earth-green system, warm cream canvas, proprietary SoDoSans typography'],

      // 媒体与消费科技 (19)
      ['media', '1win', '1win', 'Crypto casino and sportsbook. Near-black canvas, vivid green action color, dense game-tile rails'],
      ['media', 'Al Jazeera', 'aljazeera', 'Global news network. Flat white paper, dense Roboto headlines, orange signature and live red'],
      ['media', 'Apple', 'apple', 'Consumer electronics. Premium white space, SF Pro, cinematic imagery'],
      ['media', 'DJI', 'dji', 'Drone and camera maker. Studio product tiles, engineering-blue pills, tight Open Sans'],
      ['media', 'Ghost', 'ghost', 'Open-source publishing. Bold Inter, white, slate and navy bands, small black 6px buttons'],
      ['media', 'HP', 'hp', 'PC and printer maker. Pure white canvas, HP Electric Blue signal CTA, geometric Forma DJR Micro, blue chevron decorations'],
      ['media', 'IBM', 'ibm', 'Enterprise technology. Carbon design system, structured blue palette'],
      ['media', 'NVIDIA', 'nvidia', 'GPU computing. Green-black energy, technical power aesthetic'],
      ['media', 'Oura', 'oura', 'Smart ring wellness brand. Warm paper cream, editorial serif, earth-tone accents'],
      ['media', 'Pinterest', 'pinterest', 'Visual discovery platform. Red accent, masonry grid, image-first'],
      ['media', 'PlayStation', 'playstation', 'Gaming console retail. Three-surface channel layout, cyan hover-scale interaction'],
      ['media', 'SpaceX', 'spacex', 'Space technology. Stark black and white, full-bleed imagery, futuristic'],
      ['media', 'Spotify', 'spotify', 'Music streaming. Vibrant green on dark, bold type, album-art-driven'],
      ['media', 'Suno', 'suno', 'AI music creation. Near-black listening room, ivory pill buttons, Editorial New serif'],
      ['media', 'The Verge', 'theverge', 'Tech editorial media. Acid-mint and ultraviolet accents, Manuka display type'],
      ['media', 'Threads', 'threads', 'Social app by Meta. Monochrome content-first shell, black pill buttons, hairline post rows'],
      ['media', 'Uber', 'uber', 'Mobility platform. Bold black and white, tight type, urban energy'],
      ['media', 'Vodafone', 'vodafone', 'Global telecom brand. Monumental uppercase display, Vodafone Red chapter bands'],
      ['media', 'WIRED', 'wired', 'Tech magazine. Paper-white broadsheet density, custom serif, ink-blue links'],

      // 企业与咨询 (3)
      ['enterprise', 'Deloitte', 'deloitte', 'Global consultancy. Charcoal navigation, photographic hero scrims, decisive teal accent'],
      ['enterprise', 'McKinsey', 'mckinsey', 'Management consulting. Light oversized headlines, full-bleed photography, zero-radius corners'],
      ['enterprise', 'Palantir', 'palantir', 'Data and defense software. Stark dark industrial system, technical monospace details'],

      // 汽车 (7)
      ['auto', 'BMW', 'bmw', 'Luxury automotive. Dark premium surfaces, precise German engineering aesthetic'],
      ['auto', 'BMW M', 'bmw-m', 'Performance automotive. Motorsport-inspired contrast, M color accents, precision-driven layout'],
      ['auto', 'Bugatti', 'bugatti', 'Luxury hypercar. Cinema-black canvas, monochrome austerity, monumental display type'],
      ['auto', 'Ferrari', 'ferrari', 'Luxury automotive. Chiaroscuro black-white editorial, Ferrari Red with extreme sparseness'],
      ['auto', 'Lamborghini', 'lamborghini', 'Luxury hypercar. True black cathedral, gold accent, LamboType custom Neo-Grotesk'],
      ['auto', 'Renault', 'renault', 'French automotive. Vivid aurora gradients, NouvelR proprietary typeface, zero-radius buttons'],
      ['auto', 'Tesla', 'tesla', 'Electric vehicles. Radical subtraction, cinematic full-viewport photography, Universal Sans'],

      // 复古网页 (2)
      ['retro', 'Dell (1996)', 'dell-1996', 'Catalog-era enterprise web. Literal black page frame, flat color-block ribbon cards, chunky Helvetica-Black titles over Times Roman body, and hand-cut GIF stickers'],
      ['retro', 'Nintendo.com (2001)', 'nintendo-2001', 'Y2K console chrome web. Brushed-periwinkle beveled metal panels, a halftone-dotted carbon nav glowing amber, outlined Arial-Black box-art wordmarks over circuit-board hero fields, and a pixel Mario welcome bubble'],

      // 其他 (1)
      ['other', 'Slack', 'slack', 'README 未提供简介（仓库目录中存在 design-md/slack/DESIGN.md）'],
    ];

    const STYLE_LIST = RAW_STYLES.map(([category, name, slug, description]) => Object.freeze({
      category,
      name,
      slug,
      description,
      url: RAW_BASE + slug + '/DESIGN.md',
    }));
    const STYLE_BY_SLUG = Object.create(null);
    const CATEGORY_BY_KEY = Object.create(null);
    const CATEGORY_COUNTS = Object.create(null);
    for (const style of STYLE_LIST) STYLE_BY_SLUG[style.slug] = style;
    for (const category of STYLE_CATEGORIES) {
      CATEGORY_BY_KEY[category.key] = category;
      CATEGORY_COUNTS[category.key] = 0;
    }
    for (const style of STYLE_LIST) CATEGORY_COUNTS[style.category] += 1;

    const DICT = {
      en: {
        'panel.label': 'Design Style',
        'title': 'Design Style',
        'subtitle': 'All {count} design styles from VoltAgent/awesome-design-md. Browse by category, search, read the bundled DESIGN.md, copy it or an AI prompt, download the file, or compare two styles side by side.',
        'searchPlaceholder': 'Search styles, slugs, or traits…',
        'searchLabel': 'Search design styles',
        'clearSearch': 'Clear search',
        'categoriesLabel': 'Style categories',
        'tagsLabel': 'Filter by tags',
        'tagGroupTheme': 'Theme',
        'tagGroupMood': 'Mood',
        'tagGroupScene': 'Scene',
        'themeLight': 'Light',
        'themeDark': 'Dark',
        'themeBoth': 'Light & dark',
        'originalDescription': 'Original description',
        'detailPrimary': 'Primary',
        'all': 'All',
        'groupCount': '{count} styles',
        'results': '{count} matching styles',
        'about': 'About',
        'rawLink': 'DESIGN.md raw link',
        'copyLink': 'Copy link',
        'copied': 'Copied',
        'copyFailed': 'Copy failed',
        'copyBody': 'Copy DESIGN.md',
        'copyPrompt': 'Copy AI prompt',
        'loading': 'Loading…',
        'contentError': 'Could not load DESIGN.md. Make sure the plugin is up to date, then try again.',
        'toast.copiedLink': 'Copied link',
        'toast.copiedBody': 'Copied DESIGN.md',
        'toast.copiedPrompt': 'Copied AI prompt',
        'toast.copyFailed': 'Copy failed — copy the text manually.',
        'manualCopyTitle': 'Copy manually',
        'manualCopyHint': 'Clipboard access is unavailable here. Select the text below and copy it (Ctrl+C / Cmd+C).',
        'manualCopyClose': 'Close',
        'download': 'Download',
        'downloading': 'Downloading…',
        'downloaded': 'Downloaded',
        'downloadFailed': 'Could not load DESIGN.md. Open the raw link above in a new tab and save it manually.',
        'previewAlt': 'Design style preview for {name}',
        'previewFailed': 'Preview unavailable for this style.',
        'empty.title': 'Pick a style',
        'empty.body': 'Click any style card to see its description, copy its DESIGN.md or an AI-ready prompt, and download the file offline.',
        'emptySearch.title': 'No matching styles',
        'emptySearch.body': 'Try a different keyword or category.',
        'detailRegion': 'Style details',
        'actionsLabel': 'Style actions',
        'compareAdd': 'Add to compare',
        'compareRemove': 'Remove from compare',
        'compareAddLabel': 'Add {name} to compare',
        'compareRemoveLabel': 'Remove {name} from compare',
        'compareBarLabel': 'Compare bar',
        'compareSlotLabel': 'Compare slot {index}',
        'compareSlotEmpty': 'Empty slot',
        'compareNeedTwo': 'Pick one more style to compare',
        'compareStart': 'Compare',
        'compareClear': 'Clear compare',
        'compareSwap': 'Swap order',
        'compareExit': 'Back to detail',
        'compareTitle': 'Compare',
        'compareViewLabel': 'Compare view',
        'compareReplace': 'Replace',
        'compareReplaceLabel': 'Replace {name}',
        'compareRemoveButton': 'Remove',
        'compareReplacing': 'Click a card on the left to replace {name}.',
        'compareReplaceCancel': 'Cancel',
        'comparePalette': 'Palette',
        'comparePaletteLabel': '{name} color palette',
        'toast.compareAdded': 'Added to compare: {name}',
        'toast.compareRemoved': 'Removed from compare: {name}',
        'toast.compareReplaced': 'Replaced with: {name}',
        'toast.compareFull': 'You can compare up to 2 styles. Remove one first.',
      },
      zh: {
        'panel.label': '设计风格',
        'title': '设计风格',
        'subtitle': 'VoltAgent/awesome-design-md 的全部 {count} 个设计风格，按分类浏览、搜索，内置离线 DESIGN.md，可复制正文或给 AI 的指令，下载文件，或把两个风格并排对比。',
        'searchPlaceholder': '搜索风格、标签或特征…',
        'searchLabel': '搜索设计风格',
        'clearSearch': '清除搜索',
        'categoriesLabel': '风格分类',
        'tagsLabel': '标签筛选',
        'tagGroupTheme': '明暗',
        'tagGroupMood': '气质',
        'tagGroupScene': '场景',
        'themeLight': '浅色',
        'themeDark': '深色',
        'themeBoth': '双主题',
        'originalDescription': '英文原文',
        'detailPrimary': '主色',
        'all': '全部',
        'groupCount': '{count} 个风格',
        'results': '找到 {count} 个匹配风格',
        'about': '简介',
        'rawLink': 'DESIGN.md 原始链接',
        'copyLink': '复制链接',
        'copied': '已复制',
        'copyFailed': '复制失败',
        'copyBody': '复制正文',
        'copyPrompt': '复制给 AI 的指令',
        'loading': '加载中…',
        'contentError': '正文加载失败，请确认插件已更新后重试。',
        'toast.copiedLink': '已复制链接',
        'toast.copiedBody': '已复制 DESIGN.md',
        'toast.copiedPrompt': '已复制给 AI 的指令',
        'toast.copyFailed': '复制失败，请手动复制',
        'manualCopyTitle': '手动复制',
        'manualCopyHint': '当前环境无法访问剪贴板，请全选下面的内容后手动复制（Ctrl+C / Cmd+C）。',
        'manualCopyClose': '关闭',
        'download': '下载 DESIGN.md',
        'downloading': '下载中…',
        'downloaded': '已开始下载',
        'downloadFailed': '无法获取 DESIGN.md。请点击上方原始链接，在新标签页中打开后手动保存。',
        'previewAlt': '{name} 的设计风格预览图',
        'previewFailed': '该风格暂无可用预览图。',
        'empty.title': '选择一个风格',
        'empty.body': '点击任意风格卡片查看简介、复制正文或给 AI 的指令，也可以下载对应的 DESIGN.md。',
        'emptySearch.title': '没有匹配的风格',
        'emptySearch.body': '试试其他关键词、分类或标签。',
        'detailRegion': '风格详情',
        'actionsLabel': '风格操作',
        'compareAdd': '加入对比',
        'compareRemove': '移出对比',
        'compareAddLabel': '将 {name} 加入对比',
        'compareRemoveLabel': '将 {name} 移出对比',
        'compareBarLabel': '对比栏',
        'compareSlotLabel': '对比槽位 {index}',
        'compareSlotEmpty': '空位',
        'compareNeedTwo': '再选一个风格进行对比',
        'compareStart': '开始对比',
        'compareClear': '清空对比',
        'compareSwap': '交换位置',
        'compareExit': '返回详情',
        'compareTitle': '对比',
        'compareViewLabel': '对比视图',
        'compareReplace': '替换',
        'compareReplaceLabel': '替换 {name}',
        'compareRemoveButton': '移除',
        'compareReplacing': '点击左侧卡片替换：{name}',
        'compareReplaceCancel': '取消替换',
        'comparePalette': '色板',
        'comparePaletteLabel': '{name} 的色板',
        'toast.compareAdded': '已加入对比：{name}',
        'toast.compareRemoved': '已移出对比：{name}',
        'toast.compareReplaced': '已替换为：{name}',
        'toast.compareFull': '最多同时对比 2 个风格，请先移除一个',
      },
    };

    let activeSidebarLocale = '';

    function detectLanguage() {
      const documentLanguage = typeof document !== 'undefined' ? String(document.documentElement && document.documentElement.lang || '') : '';
      const browserLanguage = typeof navigator !== 'undefined' ? String(navigator.language || '') : '';
      const candidate = String(activeSidebarLocale || documentLanguage || browserLanguage);
      return candidate.toLowerCase().startsWith('zh') ? 'zh' : 'en';
    }

    function makeTranslator(language) {
      const dictionary = DICT[language] || DICT.en;
      return function translate(key, values) {
        const params = values || {};
        let value = dictionary[key];
        if (value === undefined) value = DICT.en[key];
        if (value === undefined) value = key;
        return String(value).replace(/\{(\w+)\}/g, function replacePlaceholder(match, name) {
          return params[name] === undefined ? match : String(params[name]);
        });
      };
    }

    function useActiveLanguage(locale) {
      const subscribe = React.useCallback(function subscribeLocale(onChange) {
        try {
          if (!locale || typeof locale.subscribe !== 'function') return function noop() {};
          const unsubscribe = locale.subscribe(onChange);
          return function cleanup() {
            if (typeof unsubscribe === 'function') unsubscribe();
          };
        } catch (error) {
          return function noop() {};
        }
      }, [locale]);

      const getSnapshot = React.useCallback(function readSnapshot() {
        try {
          if (locale) {
            const snapshot = typeof locale.getSnapshot === 'function'
              ? locale.getSnapshot()
              : typeof locale.getLocale === 'function' ? locale.getLocale() : null;
            let active = '';
            if (snapshot && typeof snapshot === 'object') active = snapshot.active || snapshot.locale || snapshot.language || '';
            else if (typeof snapshot === 'string') active = snapshot;
            if (active) return String(active);
          }
        } catch (error) {}
        if (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) {
          return String(document.documentElement.lang);
        }
        if (typeof navigator !== 'undefined' && navigator.language) return String(navigator.language);
        return 'en';
      }, [locale]);

      const current = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
      return String(current || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
    }

    async function copyText(text) {
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (error) {}
      try {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.top = '-1000px';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const copied = document.execCommand('copy');
        helper.remove();
        return copied;
      } catch (error) {
        return false;
      }
    }

    const CONTENT_CACHE = new Map();

    async function fetchDesignMarkdown(style) {
      if (!style) throw new Error('style is required');
      if (CONTENT_CACHE.has(style.slug)) return CONTENT_CACHE.get(style.slug);
      let response = null;
      try {
        response = await fetch(CONTENT_ENDPOINT + encodeURIComponent(style.slug), { cache: 'no-store' });
      } catch (error) {
        response = null;
      }
      if (!response || !response.ok) {
        // Older host halves have no content route; fall back to the upstream raw file.
        response = await fetch(style.url, { cache: 'no-store' });
      }
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const text = await response.text();
      CONTENT_CACHE.set(style.slug, text);
      return text;
    }

    function buildAiPrompt(style, markdown, language) {
      const label = style.name + ' / ' + style.slug;
      if (language === 'zh') {
        return '请遵循以下设计规范（风格：' + label + '）实现或改造页面，保持现有功能与信息架构，不要引入新的技术栈：\n\n' + markdown;
      }
      return 'Please implement or restyle the page using the following design specification (style: ' + label + '), keeping existing functionality and information architecture, without introducing a new tech stack:\n\n' + markdown;
    }

    function extractPalette(markdown) {
      const text = String(markdown || '');
      const colors = [];
      const seen = Object.create(null);
      function pushColor(key, hex) {
        const upper = String(hex || '').toUpperCase();
        if (!upper.length || upper.slice(0, 1) !== '#') return;
        if (seen[upper]) return;
        seen[upper] = true;
        colors.push({ key: key || '', hex: upper });
      }
      const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
      if (front) {
        const lines = front[1].split(/\r?\n/);
        let inColors = false;
        for (let i = 0; i < lines.length; i += 1) {
          const line = lines[i];
          if (/^\S/.test(line)) {
            inColors = /^colors\s*:/.test(line);
            continue;
          }
          if (!inColors) continue;
          const pair = line.match(/^\s+([A-Za-z0-9_.-]+)\s*:\s*["']?(#[0-9A-Fa-f]{3,8})["']?\s*$/);
          if (pair) {
            pushColor(pair[1], pair[2]);
            continue;
          }
          const inline = line.match(/#[0-9A-Fa-f]{6}\b/);
          if (inline) pushColor('', inline[0]);
        }
      }
      if (colors.length === 0) {
        const matches = text.match(/#[0-9A-Fa-f]{6}\b/g) || [];
        for (let i = 0; i < matches.length; i += 1) pushColor('', matches[i]);
      }
      const scored = colors.map(function scoreColor(entry, index) {
        const key = entry.key.toLowerCase();
        let weight = 30;
        if (key === 'primary') weight = 100;
        else if (key === 'accent' || key === 'brand' || key === 'secondary') weight = 85;
        else if (/^accent|^brand|^secondary/.test(key)) weight = 70;
        else if (key === 'canvas' || key === 'background' || key === 'bg' || key === 'page') weight = 80;
        else if (/canvas|background/.test(key)) weight = 55;
        else if (key === 'ink' || key === 'text' || key === 'foreground') weight = 75;
        else if (key === 'body' || key === 'muted') weight = 45;
        else if (/^surface/.test(key)) weight = 50;
        else if (/^on-/.test(key)) weight = 10;
        if (/disabled|active|hover|focus/.test(key)) weight -= 25;
        return { entry: entry, weight: weight, order: index };
      });
      scored.sort(function byScore(a, b) { return b.weight - a.weight || a.order - b.order; });
      return scored.slice(0, 5).map(function entryOf(item) { return item.entry; });
    }

    function categoryLabel(category, language) {
      if (!category) return '';
      return language === 'zh' ? category.zh : category.en;
    }

    function styleInitial(name) {
      const trimmed = String(name || '').trim();
      return trimmed ? trimmed.slice(0, 1).toUpperCase() : '?';
    }

    function iconProps(size, strokeWidth) {
      return {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: strokeWidth || 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block', flex: 'none' },
      };
    }

    function SearchGlyph(props) {
      const size = (props && props.size) || 15;
      return h('svg', iconProps(size),
        h('circle', { cx: 11, cy: 11, r: 7 }),
        h('path', { d: 'm20 20-3.2-3.2' })
      );
    }

    function CloseGlyph(props) {
      const size = (props && props.size) || 12;
      return h('svg', iconProps(size, 2),
        h('path', { d: 'M6 6l12 12M18 6 6 18' })
      );
    }

    function CopyGlyph(props) {
      const size = (props && props.size) || 14;
      return h('svg', iconProps(size),
        h('rect', { x: 9, y: 9, width: 11, height: 11, rx: 2.5 }),
        h('path', { d: 'M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5' })
      );
    }

    function CompareGlyph(props) {
      const size = (props && props.size) || 14;
      return h('svg', iconProps(size),
        h('rect', { x: 3.5, y: 4, width: 7, height: 16, rx: 1.8 }),
        h('rect', { x: 13.5, y: 4, width: 7, height: 16, rx: 1.8 })
      );
    }

    function PromptGlyph(props) {
      const size = (props && props.size) || 14;
      return h('svg', iconProps(size),
        h('path', { d: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9A1.5 1.5 0 0 1 18.5 16H9l-4 3.5V16h-.5A1.5 1.5 0 0 1 3 14.5z' }),
        h('path', { d: 'M8 8h8M8 11.5h5' })
      );
    }

    function DownloadGlyph(props) {
      const size = (props && props.size) || 14;
      return h('svg', iconProps(size),
        h('path', { d: 'M12 3v12' }),
        h('path', { d: 'm7.5 10.5 4.5 4.5 4.5-4.5' }),
        h('path', { d: 'M4 19.5h16' })
      );
    }

    function PaletteGlyph(props) {
      const size = (props && props.size) || 24;
      return h('svg', iconProps(size, 1.6),
        h('path', { d: 'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z' }),
        h('circle', { cx: 7.5, cy: 13.5, r: 1.15, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 9.8, cy: 9, r: 1.15, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 14.5, cy: 8.2, r: 1.15, fill: 'currentColor', stroke: 'none' }),
        h('circle', { cx: 17.4, cy: 11.8, r: 1.15, fill: 'currentColor', stroke: 'none' })
      );
    }

    const CSS = `
.dsp-root, .dsp-root *, .dsp-root *::before, .dsp-root *::after { box-sizing: border-box; }
.dsp-root {
  --dsp-bg: var(--dsw-alias-bg-base, #f7f6f2);
  --dsp-panel: var(--dsw-alias-bg-layer-1, #ffffff);
  --dsp-panel-2: var(--dsw-alias-bg-layer-2, #f1f0eb);
  --dsp-fg: var(--dsw-alias-label-primary, #1d1d20);
  --dsp-muted: var(--dsw-alias-label-secondary, #5f6168);
  --dsp-faint: var(--dsw-alias-label-tertiary, #8a8c94);
  --dsp-line: var(--dsw-alias-border-l2, rgba(20, 20, 25, 0.1));
  --dsp-line-strong: var(--dsw-alias-border-l3, rgba(20, 20, 25, 0.18));
  --dsp-accent: var(--dsw-alias-brand-primary, #4f66df);
  --dsp-accent-soft: var(--dsw-alias-appearance-selected-fill, rgba(79, 102, 223, 0.1));
  --dsp-accent-line: var(--dsw-alias-appearance-selected-border, rgba(79, 102, 223, 0.45));
  --dsp-hover: var(--dsw-alias-interactive-bg-hover, rgba(20, 20, 25, 0.05));
  --dsp-on-accent: var(--dsw-alias-label-on-color, #ffffff);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--dsp-bg);
  color: var(--dsp-fg);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);
  font-size: 13px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.dsp-header { flex: none; padding: 20px 30px 16px; border-bottom: 1px solid var(--dsp-line); background: linear-gradient(180deg, color-mix(in srgb, var(--dsp-panel-2) 42%, transparent), transparent 78%); }
.dsp-title-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; }
.dsp-eyebrow { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 7px; color: var(--dsp-faint); font-size: 10.5px; font-weight: 600; letter-spacing: 0.09em; text-transform: uppercase; line-height: 1; }
.dsp-eyebrow-dot { width: 6px; height: 6px; border-radius: 2px; background: var(--dsp-accent); transform: rotate(45deg); }
.dsp-title { margin: 0; font-size: 22px; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; }
.dsp-sub { margin: 7px 0 0; max-width: none; color: var(--dsp-muted); font-size: 12.5px; line-height: 1.55; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dsp-toolbar { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; padding: 12px 14px; border: 1px solid var(--dsp-line); border-radius: 14px; background: var(--dsp-panel); min-width: 0; }
.dsp-filters { display: flex; flex-direction: column; gap: 5px; padding-top: 10px; border-top: 1px solid var(--dsp-line); min-width: 0; }
.dsp-filter-row { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.dsp-filter-label { flex: none; width: 52px; padding-top: 6px; color: var(--dsp-faint); font-size: 10.5px; font-weight: 600; letter-spacing: 0.02em; line-height: 1.4; white-space: nowrap; }
.dsp-search { position: relative; flex: none; width: 100%; max-width: 340px; min-width: 0; }
.dsp-search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); display: flex; color: var(--dsp-faint); pointer-events: none; }
.dsp-search input { width: 100%; height: 34px; padding: 0 32px 0 33px; border: 1px solid var(--dsp-line); border-radius: 9px; background: var(--dsp-panel); color: var(--dsp-fg); font: inherit; font-size: 12.5px; outline: none; -webkit-appearance: none; appearance: none; transition: border-color 0.15s ease, box-shadow 0.15s ease; }
.dsp-search input::-webkit-search-cancel-button { display: none; }
.dsp-search input:hover { border-color: var(--dsp-line-strong); }
.dsp-search input:focus { border-color: var(--dsp-accent-line); box-shadow: 0 0 0 3px var(--dsp-accent-soft); }
.dsp-search input::placeholder { color: var(--dsp-faint); }
.dsp-clear { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--dsp-faint); cursor: pointer; }
.dsp-clear:hover { background: var(--dsp-hover); color: var(--dsp-fg); }
.dsp-cats { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 5px; flex: 1 1 auto; min-width: 0; padding: 0; }
.dsp-cat { flex: none; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--dsp-muted); font: inherit; font-size: 12px; line-height: 1; white-space: nowrap; cursor: pointer; transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease; }
.dsp-cat:hover { background: var(--dsp-hover); color: var(--dsp-fg); }
.dsp-cat.is-active { border-color: var(--dsp-accent-line); background: var(--dsp-accent-soft); color: var(--dsp-fg); font-weight: 600; }
.dsp-cat-count { font-size: 10.5px; font-weight: 500; color: var(--dsp-faint); font-variant-numeric: tabular-nums; }
.dsp-cat.is-active .dsp-cat-count { color: var(--dsp-muted); }
.dsp-tagbar { display: flex; flex-direction: column; gap: 2px; margin-top: 0; padding: 0; min-width: 0; }
.dsp-tag-group { flex: none; display: flex; align-items: flex-start; gap: 8px; padding: 0; border-left: 0; min-width: 0; }
.dsp-tag-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 4px; flex: 1 1 auto; min-width: 0; }
.dsp-tag-label { flex: none; width: 52px; padding-top: 5px; color: var(--dsp-faint); font-size: 10.5px; font-weight: 600; letter-spacing: 0.02em; line-height: 1.4; white-space: nowrap; }
.dsp-tag-chip { flex: none; height: 24px; padding: 0 9px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: var(--dsp-muted); font: inherit; font-size: 11.5px; line-height: 1; white-space: nowrap; cursor: pointer; transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease; }
.dsp-tag-chip:hover { background: var(--dsp-hover); color: var(--dsp-fg); }
.dsp-tag-chip.is-active { border-color: var(--dsp-accent-line); background: var(--dsp-accent-soft); color: var(--dsp-fg); font-weight: 600; }
.dsp-content { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 356px; gap: 22px; padding: 18px 30px 24px; }
.dsp-list { min-height: 0; overflow-y: auto; overflow-x: hidden; padding-right: 8px; padding-bottom: 8px; scrollbar-gutter: stable; overscroll-behavior: contain; }
.dsp-result-note { display: inline-flex; align-items: center; margin: 0 0 14px; padding: 5px 10px; border: 1px solid var(--dsp-line); border-radius: 999px; background: var(--dsp-panel); color: var(--dsp-muted); font-size: 11.5px; line-height: 1.3; }
.dsp-group { margin-bottom: 20px; }
.dsp-group:last-child { margin-bottom: 0; }
.dsp-group-head { position: sticky; top: 0; z-index: 2; display: flex; align-items: baseline; gap: 8px; margin: 0; padding: 2px 0 8px; background: var(--dsp-bg); }
.dsp-group-title { margin: 0; font-size: 13px; font-weight: 600; letter-spacing: -0.005em; line-height: 1.3; }
.dsp-group-count { color: var(--dsp-faint); font-size: 11px; font-variant-numeric: tabular-nums; }
.dsp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(226px, 1fr)); gap: 10px; }
.dsp-card { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 3px; width: 100%; min-height: 104px; padding: 13px 14px 12px; border: 1px solid var(--dsp-line); border-radius: 12px; background: var(--dsp-panel); color: var(--dsp-fg); font: inherit; text-align: left; cursor: pointer; transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease; }
.dsp-card:hover { transform: translateY(-1px); border-color: var(--dsp-line-strong); box-shadow: 0 6px 16px -10px rgba(0, 0, 0, 0.35); }
.dsp-card:active { transform: translateY(0); }
.dsp-card:focus-visible { outline: 2px solid var(--dsp-accent); outline-offset: 2px; }
.dsp-card.is-viewing { border-color: var(--dsp-accent-line); background: var(--dsp-accent-soft); box-shadow: inset 0 0 0 1px var(--dsp-accent-line); }
.dsp-card.is-viewing:hover { box-shadow: inset 0 0 0 1px var(--dsp-accent-line), 0 6px 16px -10px rgba(0, 0, 0, 0.35); }
.dsp-card-name { max-width: 100%; color: var(--dsp-fg); font-size: 13.5px; font-weight: 600; line-height: 1.35; letter-spacing: -0.005em; }
.dsp-card-slug { max-width: 100%; color: var(--dsp-faint); font-family: var(--ds-font-family-code, ui-monospace, "SF Mono", Consolas, monospace); font-size: 10.5px; line-height: 1.4; overflow-wrap: anywhere; }
.dsp-card-desc { margin-top: 4px; color: var(--dsp-muted); font-size: 12px; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.dsp-card-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 7px; }
.dsp-tag { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border: 1px solid var(--dsp-line); border-radius: 999px; background: var(--dsp-panel-2); color: var(--dsp-muted); font-size: 10px; line-height: 1; white-space: nowrap; }
.dsp-card-wrap { position: relative; display: flex; }
.dsp-card-wrap .dsp-card { flex: 1 1 auto; height: 100%; }
.dsp-card-name { padding-right: 24px; }
.dsp-card-compare { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 26px; height: 26px; padding: 0; border: 1px solid var(--dsp-line); border-radius: 8px; background: var(--dsp-panel); color: var(--dsp-muted); cursor: pointer; opacity: 0; transition: opacity 0.15s ease, color 0.15s ease, border-color 0.15s ease, background 0.15s ease; }
.dsp-card-wrap:hover .dsp-card-compare, .dsp-card-wrap:focus-within .dsp-card-compare, .dsp-card-compare.is-active { opacity: 1; }
.dsp-card-compare:hover { color: var(--dsp-fg); border-color: var(--dsp-line-strong); }
.dsp-card-compare.is-active { color: var(--dsp-accent); border-color: var(--dsp-accent-line); background: var(--dsp-accent-soft); }
.dsp-card-compare:focus-visible { outline: 2px solid var(--dsp-accent); outline-offset: 2px; }
.dsp-detail { position: relative; min-height: 0; overflow-y: auto; padding-right: 2px; overscroll-behavior: contain; }
.dsp-detail-card { position: sticky; top: 0; padding: 18px 18px 16px; border: 1px solid var(--dsp-line); border-radius: 16px; background: var(--dsp-panel); box-shadow: 0 12px 32px -26px rgba(0, 0, 0, 0.45); }
.dsp-detail-head { display: flex; align-items: flex-start; gap: 12px; }
.dsp-preview { margin: 12px 0 2px; border: 1px solid var(--dsp-line); border-radius: 12px; overflow: hidden; background: var(--dsp-panel-2); aspect-ratio: 360 / 236; }
.dsp-preview img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dsp-preview-fallback { display: flex; align-items: center; justify-content: center; padding: 14px; color: var(--dsp-faint); font-size: 11.5px; line-height: 1.5; text-align: center; }
.dsp-mark { flex: none; display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid var(--dsp-line); border-radius: 11px; background: var(--dsp-panel-2); color: var(--dsp-accent); font-size: 16px; font-weight: 600; line-height: 1; text-transform: uppercase; }
.dsp-detail-titles { flex: 1 1 auto; min-width: 0; }
.dsp-detail-name { margin: 0; font-size: 17px; font-weight: 600; line-height: 1.3; letter-spacing: -0.012em; overflow-wrap: anywhere; }
.dsp-detail-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 8px; margin-top: 6px; }
.dsp-detail-slug { color: var(--dsp-faint); font-family: var(--ds-font-family-code, ui-monospace, "SF Mono", Consolas, monospace); font-size: 10.5px; line-height: 1.4; overflow-wrap: anywhere; }
.dsp-cat-badge { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border: 1px solid var(--dsp-line); border-radius: 999px; background: var(--dsp-panel-2); color: var(--dsp-muted); font-size: 10.5px; line-height: 1; white-space: nowrap; }
.dsp-compare-toggle { height: 24px; padding: 0 9px; border-radius: 999px; font-size: 11.5px; gap: 5px; }
.dsp-compare-toggle.is-active { border-color: var(--dsp-accent-line); background: var(--dsp-accent-soft); color: var(--dsp-accent); }
.dsp-section-label { margin: 16px 0 6px; color: var(--dsp-faint); font-size: 10px; font-weight: 600; letter-spacing: 0.08em; line-height: 1.2; text-transform: uppercase; }
.dsp-description { margin: 0; color: var(--dsp-fg); font-size: 13px; line-height: 1.65; }
.dsp-detail-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
.dsp-desc-original { margin: 6px 0 0; padding-left: 10px; border-left: 2px solid var(--dsp-line); color: var(--dsp-muted); font-size: 11.5px; line-height: 1.55; }
.dsp-orig-label { color: var(--dsp-faint); font-size: 10px; font-weight: 600; letter-spacing: 0.04em; margin-right: 2px; white-space: nowrap; }
.dsp-url { display: block; padding: 9px 10px; border: 1px solid var(--dsp-line); border-radius: 9px; background: var(--dsp-panel-2); color: var(--dsp-muted); font-family: var(--ds-font-family-code, ui-monospace, "SF Mono", Consolas, monospace); font-size: 10.5px; line-height: 1.55; overflow-wrap: anywhere; word-break: break-word; text-decoration: none; transition: color 0.15s ease, border-color 0.15s ease; }
.dsp-url:hover { border-color: var(--dsp-accent-line); color: var(--dsp-accent); }
.dsp-url:focus-visible { outline: 2px solid var(--dsp-accent); outline-offset: 2px; }
.dsp-actions { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; }
.dsp-action-row { display: flex; gap: 8px; }
.dsp-action-row .dsp-btn { flex: 1 1 0; min-width: 0; padding: 0 8px; }
.dsp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; padding: 0 14px; border: 1px solid var(--dsp-line); border-radius: 9px; background: var(--dsp-panel); color: var(--dsp-fg); font: inherit; font-size: 12.5px; font-weight: 500; line-height: 1; white-space: nowrap; cursor: pointer; transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease; }
.dsp-btn:hover:not(:disabled) { border-color: var(--dsp-line-strong); background: var(--dsp-hover); }
.dsp-btn-primary { border-color: var(--dsp-accent); background: var(--dsp-accent); color: var(--dsp-on-accent); }
.dsp-btn-primary:hover:not(:disabled) { border-color: var(--dsp-accent); background: var(--dsp-accent); opacity: 0.9; }
.dsp-btn:focus-visible { outline: 2px solid var(--dsp-accent); outline-offset: 2px; }
.dsp-btn:disabled { cursor: default; opacity: 0.55; }
.dsp-download-error { margin: 0; padding: 9px 10px; border: 1px solid var(--dsp-line); border-radius: 9px; background: var(--dsw-alias-state-error-secondary, rgba(190, 60, 60, 0.1)); color: var(--dsw-alias-state-error-primary, #a33); font-size: 11.5px; line-height: 1.5; }
.dsp-detail-empty { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 34px 24px; border: 1px dashed var(--dsp-line-strong); border-radius: 16px; text-align: center; color: var(--dsp-muted); }
.dsp-detail-empty h2 { margin: 12px 0 0; color: var(--dsp-fg); font-size: 14px; font-weight: 600; }
.dsp-detail-empty p { margin: 0; max-width: 36ch; color: var(--dsp-muted); font-size: 12px; line-height: 1.6; }
.dsp-empty-icon { display: grid; place-items: center; width: 52px; height: 52px; border: 1px solid var(--dsp-line); border-radius: 16px; background: var(--dsp-panel-2); color: var(--dsp-accent); }
.dsp-empty { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 64px 20px; border: 1px dashed var(--dsp-line); border-radius: 16px; text-align: center; }
.dsp-empty .dsp-empty-icon { width: 44px; height: 44px; border-radius: 13px; color: var(--dsp-faint); }
.dsp-empty h3 { margin: 10px 0 0; color: var(--dsp-fg); font-size: 14px; font-weight: 600; }
.dsp-empty p { margin: 0; color: var(--dsp-muted); font-size: 12px; }
.dsp-toast { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 5; max-width: calc(100% - 40px); padding: 9px 14px; border: 1px solid var(--dsp-line-strong); border-radius: 999px; background: var(--dsp-panel); color: var(--dsp-fg); font-size: 12.5px; line-height: 1.2; text-align: center; box-shadow: 0 10px 28px -14px rgba(0, 0, 0, 0.4); pointer-events: none; }
.dsp-modal { position: fixed; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 15, 20, 0.45); }
.dsp-modal-card { display: flex; flex-direction: column; gap: 10px; width: min(680px, 100%); max-height: 86vh; padding: 18px; border: 1px solid var(--dsp-line); border-radius: 16px; background: var(--dsp-panel); color: var(--dsp-fg); box-shadow: 0 24px 64px -24px rgba(0, 0, 0, 0.55); }
.dsp-modal-title { margin: 0; font-size: 15px; font-weight: 600; }
.dsp-modal-hint { margin: 0; color: var(--dsp-muted); font-size: 12px; line-height: 1.55; }
.dsp-manual-textarea { width: 100%; min-height: 220px; flex: 1 1 auto; resize: vertical; padding: 10px; border: 1px solid var(--dsp-line); border-radius: 9px; background: var(--dsp-panel-2); color: var(--dsp-fg); font-family: var(--ds-font-family-code, ui-monospace, "SF Mono", Consolas, monospace); font-size: 11.5px; line-height: 1.55; }
.dsp-modal-actions { display: flex; justify-content: flex-end; gap: 8px; }
.dsp-btn-sm { height: 30px; padding: 0 11px; border-radius: 8px; font-size: 12px; }
.dsp-compare-bar { flex: none; display: flex; align-items: center; gap: 10px 14px; flex-wrap: wrap; padding: 10px 30px; border-top: 1px solid var(--dsp-line); background: var(--dsp-panel); }
.dsp-compare-slots { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsp-compare-slot { display: inline-flex; align-items: center; gap: 4px; max-width: 100%; height: 30px; padding: 0 5px 0 11px; border: 1px solid var(--dsp-line); border-radius: 999px; background: var(--dsp-panel-2); font-size: 12px; line-height: 1; }
.dsp-compare-slot.is-empty { padding: 0 12px; border-style: dashed; background: transparent; color: var(--dsp-faint); }
.dsp-compare-slot-name { max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.dsp-compare-slot-remove { display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--dsp-muted); cursor: pointer; }
.dsp-compare-slot-remove:hover { background: var(--dsp-hover); color: var(--dsp-fg); }
.dsp-compare-slot-remove:focus-visible { outline: 2px solid var(--dsp-accent); outline-offset: 1px; }
.dsp-compare-need { color: var(--dsp-muted); font-size: 12px; }
.dsp-compare-bar-actions { flex: none; display: flex; align-items: center; gap: 8px; margin-left: auto; }
.dsp-replace-note { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 10px; border: 1px solid var(--dsp-accent-line); border-radius: 10px; background: var(--dsp-accent-soft); color: var(--dsp-fg); font-size: 12px; line-height: 1.4; }
.dsp-replace-text { flex: 1 1 auto; min-width: 0; }
.dsp-compare-card { padding: 16px 14px 14px; }
.dsp-compare-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.dsp-compare-title { margin: 0; font-size: 15px; font-weight: 600; line-height: 1.3; }
.dsp-compare-controls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dsp-compare-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.dsp-compare-col { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px; border: 1px solid var(--dsp-line); border-radius: 12px; background: var(--dsp-bg); }
.dsp-compare-col .dsp-preview { margin: 0; border-radius: 9px; }
.dsp-compare-name { margin: 2px 0 0; font-size: 13px; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
.dsp-compare-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 6px; }
.dsp-compare-desc { margin: 0; color: var(--dsp-muted); font-size: 11.5px; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.dsp-palette { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.dsp-palette-label { margin-right: 2px; color: var(--dsp-faint); font-size: 9.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
.dsp-palette-swatch { flex: none; width: 16px; height: 16px; border: 1px solid var(--dsp-line-strong); border-radius: 50%; }
.dsp-compare-foot { display: flex; flex-direction: column; gap: 6px; margin-top: auto; padding-top: 4px; }
.dsp-compare-actions { display: flex; gap: 6px; margin-top: 0; }
.dsp-compare-actions .dsp-btn { flex: 1 1 0; min-width: 0; height: 30px; padding: 0 6px; font-size: 11.5px; }
.dsp-compare-placeholder { display: flex; align-items: center; justify-content: center; min-height: 160px; padding: 12px; border: 1px dashed var(--dsp-line-strong); border-radius: 12px; color: var(--dsp-muted); font-size: 11.5px; line-height: 1.5; text-align: center; }
@media (hover: none) {
  .dsp-card-compare { opacity: 1; }
}
@media (max-width: 1040px) {
  .dsp-header { padding: 18px 22px 14px; }
  .dsp-content { grid-template-columns: minmax(0, 1fr) 320px; gap: 16px; padding: 16px 22px 20px; }
  .dsp-search { max-width: 100%; }
  .dsp-compare-bar { padding: 10px 22px; }
}
@media (max-width: 880px) {
  .dsp-root { height: auto; min-height: 100%; overflow: visible; }
  .dsp-header { padding: 16px 18px 12px; }
  .dsp-title-row { flex-direction: column; align-items: stretch; gap: 10px; }
  .dsp-title { font-size: 20px; }
  .dsp-toolbar { padding: 10px 12px; }
  .dsp-search { max-width: none; }
  .dsp-content { display: flex; flex-direction: column; gap: 16px; padding: 14px 18px 28px; }
  .dsp-list { overflow: visible; padding-right: 0; }
  .dsp-detail { order: -1; overflow: visible; }
  .dsp-detail:not(.has-view) { display: none; }
  .dsp-detail-card { position: static; }
  .dsp-group-head { position: static; padding-top: 2px; }
  .dsp-grid { grid-template-columns: repeat(auto-fill, minmax(196px, 1fr)); gap: 8px; }
  .dsp-compare-bar { padding: 10px 18px; }
  .dsp-compare-bar-actions { margin-left: 0; }
}
@media (max-width: 520px) {
  .dsp-grid { grid-template-columns: 1fr; }
  .dsp-card { min-height: 0; }
  .dsp-compare-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .dsp-root * { transition: none !important; scroll-behavior: auto !important; }
  .dsp-card:hover { transform: none; }
}
`;

    function PanelIcon(props) {
      const size = (props && props.size) || 18;
      const active = Boolean(props && props.active);
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
        style: { display: 'block', flex: 'none', opacity: active ? 1 : 0.86 },
      },
      h('path', { d: 'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z' }),
      h('circle', { cx: 7.5, cy: 13.5, r: 1.15, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 9.8, cy: 9, r: 1.15, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 14.5, cy: 8.2, r: 1.15, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 17.4, cy: 11.8, r: 1.15, fill: 'currentColor', stroke: 'none' })
      );
    }

    function DesignStylePage(props) {
      const locale = props && props.locale;
      const language = useActiveLanguage(locale);
      const t = React.useMemo(function makeT() { return makeTranslator(language); }, [language]);

      const [query, setQuery] = React.useState('');
      const [category, setCategory] = React.useState('all');
      const [viewingSlug, setViewingSlug] = React.useState(null);
      const [copyFeedback, setCopyFeedback] = React.useState(null);
      const [pendingCopy, setPendingCopy] = React.useState(null);
      const [toast, setToast] = React.useState(null);
      const [manualCopy, setManualCopy] = React.useState(null);
      const [downloadState, setDownloadState] = React.useState('idle');
      const [compareSlugs, setCompareSlugs] = React.useState([]);
      const [compareOpen, setCompareOpen] = React.useState(false);
      const [replaceSlot, setReplaceSlot] = React.useState(null);
      const [palettes, setPalettes] = React.useState({});
      const [brokenPreviews, setBrokenPreviews] = React.useState({});
      const [zhCatalog, setZhCatalog] = React.useState(null);
      const [tagTheme, setTagTheme] = React.useState('all');
      const [tagMood, setTagMood] = React.useState('all');
      const [tagScene, setTagScene] = React.useState('all');
      const toastTimer = React.useRef(null);
      const feedbackTimer = React.useRef(null);
      const downloadTimer = React.useRef(null);
      const detailRef = React.useRef(null);
      const manualTextareaRef = React.useRef(null);

      React.useEffect(function clearTimersOnUnmount() {
        return function cleanup() {
          if (toastTimer.current) clearTimeout(toastTimer.current);
          if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
          if (downloadTimer.current) clearTimeout(downloadTimer.current);
        };
      }, []);

      React.useEffect(function loadZhCatalogOnMount() {
        let cancelled = false;
        if (typeof fetch !== 'function') return function cancelCatalogLoad() { cancelled = true; };
        fetch(CATALOG_ZH_ENDPOINT)
          .then(function parseCatalogResponse(response) { return response && response.ok ? response.json() : null; })
          .then(function storeZhCatalog(data) {
            if (!cancelled && data && data.styles) setZhCatalog(data);
          })
          .catch(function ignoreCatalogFailure() {});
        return function cancelCatalogLoad() { cancelled = true; };
      }, []);

      React.useEffect(function resetTransientState() {
        setCopyFeedback(null);
        setPendingCopy(null);
        setToast(null);
        setManualCopy(null);
        setDownloadState('idle');
        if (toastTimer.current) { clearTimeout(toastTimer.current); toastTimer.current = null; }
        if (feedbackTimer.current) { clearTimeout(feedbackTimer.current); feedbackTimer.current = null; }
        if (downloadTimer.current) { clearTimeout(downloadTimer.current); downloadTimer.current = null; }
      }, [viewingSlug]);

      React.useEffect(function focusManualCopyText() {
        if (!manualCopy) return;
        const node = manualTextareaRef.current;
        if (node && typeof node.focus === 'function') node.focus();
        if (node && typeof node.select === 'function') node.select();
      }, [manualCopy]);

      React.useEffect(function revealDetailOnNarrowScreens() {
        if (!viewingSlug || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
        if (!window.matchMedia('(max-width: 880px)').matches) return;
        const node = detailRef.current;
        if (node && typeof node.scrollIntoView === 'function') {
          node.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
      }, [viewingSlug]);

      const compareKey = compareSlugs.join('|');

      React.useEffect(function loadComparePalettes() {
        if (!compareOpen) return undefined;
        let cancelled = false;
        compareSlugs.forEach(function loadPalette(slug) {
          if (palettes[slug]) return;
          const style = STYLE_BY_SLUG[slug];
          if (!style) return;
          fetchDesignMarkdown(style).then(function applyPalette(markdown) {
            if (cancelled) return;
            const palette = extractPalette(markdown);
            setPalettes(function put(prev) {
              if (prev[slug]) return prev;
              const next = Object.assign({}, prev);
              next[slug] = palette;
              return next;
            });
          }).catch(function markPaletteFailed() {
            if (cancelled) return;
            setPalettes(function put(prev) {
              if (prev[slug]) return prev;
              const next = Object.assign({}, prev);
              next[slug] = [];
              return next;
            });
          });
        });
        return function cancelPaletteLoad() { cancelled = true; };
      }, [compareOpen, compareKey]);

      React.useEffect(function cancelReplaceOnEscape() {
        if (replaceSlot === null) return undefined;
        if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined;
        function onKeyDown(event) {
          if (event && event.key === 'Escape') setReplaceSlot(null);
        }
        window.addEventListener('keydown', onKeyDown);
        return function cleanupKeyDown() {
          if (typeof window.removeEventListener === 'function') window.removeEventListener('keydown', onKeyDown);
        };
      }, [replaceSlot]);

      const zhStyles = language === 'zh' && zhCatalog && zhCatalog.styles ? zhCatalog.styles : null;

      function zhMetaOf(slug) {
        return zhStyles ? zhStyles[slug] || null : null;
      }

      function descFor(style) {
        const meta = zhMetaOf(style.slug);
        return meta && meta.zhDesc ? meta.zhDesc : style.description;
      }

      function themeTextFor(themeKey) {
        return themeKey === 'light' ? t('themeLight') : themeKey === 'dark' ? t('themeDark') : t('themeBoth');
      }

      const filteredStyles = React.useMemo(function filterStyles() {
        const needle = query.trim().toLowerCase();
        return STYLE_LIST.filter(function keep(style) {
          if (category !== 'all' && style.category !== category) return false;
          const meta = zhStyles ? zhStyles[style.slug] : null;
          if (zhStyles) {
            if (tagTheme !== 'all' && (!meta || meta.theme !== tagTheme)) return false;
            if (tagMood !== 'all' && (!meta || meta.mood.indexOf(tagMood) === -1)) return false;
            if (tagScene !== 'all' && (!meta || meta.scene.indexOf(tagScene) === -1)) return false;
          }
          if (!needle) return true;
          const cat = CATEGORY_BY_KEY[style.category];
          let haystack = (style.name + ' ' + style.slug + ' ' + style.description + ' ' + cat.zh + ' ' + cat.en).toLowerCase();
          if (meta) {
            const themeText = meta.theme === 'light' ? t('themeLight') : meta.theme === 'dark' ? t('themeDark') : t('themeBoth');
            haystack += (' ' + meta.zhDesc + ' ' + meta.mood.join(' ') + ' ' + meta.scene.join(' ') + ' ' + meta.primary + ' ' + themeText).toLowerCase();
          }
          return haystack.indexOf(needle) !== -1;
        });
      }, [query, category, zhStyles, tagTheme, tagMood, tagScene, t]);

      const groups = React.useMemo(function groupStyles() {
        return STYLE_CATEGORIES
          .map(function toGroup(cat) {
            return { cat: cat, styles: filteredStyles.filter(function inCategory(style) { return style.category === cat.key; }) };
          })
          .filter(function nonEmpty(group) { return group.styles.length > 0; });
      }, [filteredStyles]);

      const chips = React.useMemo(function buildChips() {
        return [{ key: 'all', label: t('all'), count: STYLE_LIST.length }].concat(
          STYLE_CATEGORIES.map(function toChip(cat) {
            return { key: cat.key, label: categoryLabel(cat, language), count: CATEGORY_COUNTS[cat.key] };
          })
        );
      }, [t, language]);

      const viewed = viewingSlug ? STYLE_BY_SLUG[viewingSlug] : null;
      const viewedInCompare = viewed ? compareSlugs.indexOf(viewed.slug) !== -1 : false;
      const comparing = compareOpen && compareSlugs.length > 0;

      function openDetail(style) {
        setViewingSlug(style.slug);
        setCompareOpen(false);
        setReplaceSlot(null);
      }

      function markPreviewBroken(slug) {
        setBrokenPreviews(function put(prev) {
          if (prev[slug]) return prev;
          const next = Object.assign({}, prev);
          next[slug] = true;
          return next;
        });
      }

      function toggleCompare(style) {
        if (!style) return;
        if (compareSlugs.indexOf(style.slug) !== -1) {
          removeFromCompare(style.slug);
          return;
        }
        if (compareSlugs.length >= 2) {
          showToast(t('toast.compareFull'));
          return;
        }
        setCompareSlugs(compareSlugs.concat(style.slug));
        showToast(t('toast.compareAdded', { name: style.name }));
      }

      function removeFromCompare(slug) {
        const style = STYLE_BY_SLUG[slug];
        const next = compareSlugs.filter(function keep(item) { return item !== slug; });
        setCompareSlugs(next);
        setReplaceSlot(null);
        if (compareOpen) {
          setCompareOpen(false);
          setViewingSlug(next.length ? next[0] : null);
        } else if (style) {
          showToast(t('toast.compareRemoved', { name: style.name }));
        }
      }

      function clearCompare() {
        setCompareSlugs([]);
        setReplaceSlot(null);
        if (compareOpen) {
          setCompareOpen(false);
          setViewingSlug(null);
        }
      }

      function openCompare() {
        if (compareSlugs.length < 2) return;
        setReplaceSlot(null);
        setCompareOpen(true);
      }

      function exitCompare() {
        setReplaceSlot(null);
        setCompareOpen(false);
        if (!viewingSlug && compareSlugs.length) setViewingSlug(compareSlugs[0]);
      }

      function swapCompare() {
        if (compareSlugs.length < 2) return;
        setCompareSlugs(compareSlugs.slice().reverse());
        setReplaceSlot(null);
      }

      function startReplace(index) {
        setReplaceSlot(index);
      }

      function cancelReplace() {
        setReplaceSlot(null);
      }

      function replaceSlotWith(style) {
        if (replaceSlot === null || !style) return;
        const index = replaceSlot;
        const other = index === 0 ? 1 : 0;
        const next = compareSlugs.slice();
        if (next[index] === style.slug) {
          setReplaceSlot(null);
          return;
        }
        if (next[other] === style.slug) {
          next[other] = next[index];
          next[index] = style.slug;
        } else {
          next[index] = style.slug;
        }
        setCompareSlugs(next);
        setReplaceSlot(null);
        showToast(t('toast.compareReplaced', { name: style.name }));
      }

      function selectCard(style) {
        if (compareOpen && replaceSlot !== null) {
          replaceSlotWith(style);
          return;
        }
        openDetail(style);
      }

      function showToast(message) {
        setToast(message);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(function clearToast() {
          setToast(null);
          toastTimer.current = null;
        }, 2200);
      }

      function showFeedback(target, ok) {
        setCopyFeedback({ target: target, ok: ok });
        if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
        feedbackTimer.current = setTimeout(function clearFeedback() {
          setCopyFeedback(null);
          feedbackTimer.current = null;
        }, ok ? 1800 : 3000);
      }

      async function copyLink() {
        if (!viewed) return;
        const copied = await copyText(viewed.url);
        showFeedback('link', copied);
        if (copied) {
          showToast(t('toast.copiedLink'));
        } else {
          showToast(t('toast.copyFailed'));
          setManualCopy({ text: viewed.url });
        }
      }

      async function copyDesign(kind) {
        if (!viewed || pendingCopy) return;
        setPendingCopy(kind);
        try {
          const markdown = await fetchDesignMarkdown(viewed);
          const text = kind === 'prompt' ? buildAiPrompt(viewed, markdown, language) : markdown;
          const copied = await copyText(text);
          showFeedback(kind, copied);
          if (copied) {
            showToast(t(kind === 'prompt' ? 'toast.copiedPrompt' : 'toast.copiedBody'));
          } else {
            showToast(t('toast.copyFailed'));
            setManualCopy({ text: text });
          }
        } catch (error) {
          showToast(t('contentError'));
        } finally {
          setPendingCopy(null);
        }
      }

      async function downloadDesign() {
        if (!viewed || downloadState === 'working') return;
        setDownloadState('working');
        try {
          const text = await fetchDesignMarkdown(viewed);
          const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
          const href = URL.createObjectURL(blob);
          const anchor = document.createElement('a');
          anchor.href = href;
          anchor.download = viewed.slug + '-DESIGN.md';
          anchor.style.display = 'none';
          document.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
          setTimeout(function revoke() { URL.revokeObjectURL(href); }, 1500);
          setDownloadState('done');
          if (downloadTimer.current) clearTimeout(downloadTimer.current);
          downloadTimer.current = setTimeout(function resetDownloadState() {
            setDownloadState('idle');
            downloadTimer.current = null;
          }, 2200);
        } catch (error) {
          setDownloadState('error');
        }
      }

      const isFiltered = query.trim().length > 0 || category !== 'all' || tagTheme !== 'all' || tagMood !== 'all' || tagScene !== 'all';

      const zhTagbar = zhStyles ? h('div', { className: 'dsp-tagbar', role: 'group', 'aria-label': t('tagsLabel') },
        h('div', { className: 'dsp-tag-group', role: 'group', 'aria-label': t('tagGroupTheme') },
          h('span', { className: 'dsp-tag-label' }, t('tagGroupTheme')),
          h('div', { className: 'dsp-tag-chips' },
            [{ key: 'all', label: t('all') }, { key: 'light', label: t('themeLight') }, { key: 'dark', label: t('themeDark') }, { key: 'both', label: t('themeBoth') }].map(function renderThemeChip(option) {
              const active = tagTheme === option.key;
              return h('button', {
                key: 'theme-' + option.key,
                type: 'button',
                className: 'dsp-tag-chip' + (active ? ' is-active' : ''),
                'aria-pressed': active,
                onClick: function pickTheme() { setTagTheme(option.key); },
              }, option.label);
            })
          )
        ),
        h('div', { className: 'dsp-tag-group', role: 'group', 'aria-label': t('tagGroupMood') },
          h('span', { className: 'dsp-tag-label' }, t('tagGroupMood')),
          h('div', { className: 'dsp-tag-chips' },
            [{ key: 'all', label: t('all') }].concat((zhCatalog.moods || []).map(function moodOption(value) { return { key: value, label: value }; })).map(function renderMoodChip(option) {
              const active = tagMood === option.key;
              return h('button', {
                key: 'mood-' + option.key,
                type: 'button',
                className: 'dsp-tag-chip' + (active ? ' is-active' : ''),
                'aria-pressed': active,
                onClick: function pickMood() { setTagMood(option.key); },
              }, option.label);
            })
          )
        ),
        h('div', { className: 'dsp-tag-group', role: 'group', 'aria-label': t('tagGroupScene') },
          h('span', { className: 'dsp-tag-label' }, t('tagGroupScene')),
          h('div', { className: 'dsp-tag-chips' },
            [{ key: 'all', label: t('all') }].concat((zhCatalog.scenes || []).map(function sceneOption(value) { return { key: value, label: value }; })).map(function renderSceneChip(option) {
              const active = tagScene === option.key;
              return h('button', {
                key: 'scene-' + option.key,
                type: 'button',
                className: 'dsp-tag-chip' + (active ? ' is-active' : ''),
                'aria-pressed': active,
                onClick: function pickScene() { setTagScene(option.key); },
              }, option.label);
            })
          )
        )
      ) : null;

      const header = h('header', { className: 'dsp-header' },
        h('div', { className: 'dsp-title-row' },
          h('div', null,
            h('div', { className: 'dsp-eyebrow' },
              h('span', { className: 'dsp-eyebrow-dot', 'aria-hidden': true }),
              'awesome-design-md'
            ),
            h('h1', { className: 'dsp-title' }, t('title')),
            h('p', { className: 'dsp-sub', title: t('subtitle', { count: STYLE_LIST.length }) }, t('subtitle', { count: STYLE_LIST.length }))
          ),
        ),
        h('div', { className: 'dsp-toolbar' },
          h('div', { className: 'dsp-search' },
            h('span', { className: 'dsp-search-icon' }, h(SearchGlyph, { size: 15 })),
            h('input', {
              type: 'search',
              value: query,
              onChange: function onQueryChange(event) { setQuery(event.target.value); },
              placeholder: t('searchPlaceholder'),
              'aria-label': t('searchLabel'),
              autoComplete: 'off',
              spellCheck: false,
            }),
            query
              ? h('button', {
                  type: 'button',
                  className: 'dsp-clear',
                  onClick: function clearQuery() { setQuery(''); },
                  'aria-label': t('clearSearch'),
                  title: t('clearSearch'),
                }, h(CloseGlyph, { size: 12 }))
              : null
          ),
          h('div', { className: 'dsp-filters' },
            h('div', { className: 'dsp-filter-row' },
              h('span', { className: 'dsp-filter-label' }, t('categoriesLabel')),
              h('div', { className: 'dsp-cats', role: 'group', 'aria-label': t('categoriesLabel') },
                chips.map(function renderChip(chip) {
                  const active = category === chip.key;
                  return h('button', {
                    key: chip.key,
                    type: 'button',
                    className: 'dsp-cat' + (active ? ' is-active' : ''),
                    'aria-pressed': active,
                    onClick: function selectCategory() { setCategory(chip.key); },
                  },
                  h('span', null, chip.label),
                  h('span', { className: 'dsp-cat-count' }, String(chip.count))
                  );
                })
              )
            ),
            zhTagbar
          )
        )
      );

      const listContent = groups.length === 0
        ? h('div', { className: 'dsp-empty' },
            h('div', { className: 'dsp-empty-icon' }, h(PaletteGlyph, { size: 24 })),
            h('h3', null, t('emptySearch.title')),
            h('p', null, t('emptySearch.body'))
          )
        : groups.map(function renderGroup(group) {
            const cat = group.cat;
            const titleId = 'dsp-group-' + cat.key;
            return h('section', { key: cat.key, className: 'dsp-group', 'aria-labelledby': titleId },
              h('div', { className: 'dsp-group-head' },
                h('h2', { id: titleId, className: 'dsp-group-title' }, categoryLabel(cat, language)),
                h('span', { className: 'dsp-group-count' }, t('groupCount', { count: group.styles.length }))
              ),
              h('div', { className: 'dsp-grid' },
                group.styles.map(function renderCard(style) {
                  const isViewing = style.slug === viewingSlug && !comparing;
                  const isCompared = compareSlugs.indexOf(style.slug) !== -1;
                  const compareLabel = isCompared
                    ? t('compareRemoveLabel', { name: style.name })
                    : t('compareAddLabel', { name: style.name });
                  const meta = zhMetaOf(style.slug);
                  const zhDesc = meta && meta.zhDesc ? meta.zhDesc : null;
                  return h('div', { key: style.slug, className: 'dsp-card-wrap' },
                    h('button', {
                      type: 'button',
                      className: 'dsp-card' + (isViewing ? ' is-viewing' : ''),
                      'aria-pressed': isViewing,
                      onClick: function selectStyle() { selectCard(style); },
                    },
                    h('span', { className: 'dsp-card-name' }, style.name),
                    h('code', { className: 'dsp-card-slug' }, style.slug),
                    h('span', { className: 'dsp-card-desc', title: style.description }, zhDesc || style.description),
                    zhDesc ? h('span', { className: 'dsp-card-tags' }, meta.mood.concat(meta.scene).map(function renderCardTag(tag, tagIndex) {
                      return h('span', { key: tag + '-' + tagIndex, className: 'dsp-tag' }, tag);
                    })) : null
                    ),
                    h('button', {
                      type: 'button',
                      className: 'dsp-card-compare' + (isCompared ? ' is-active' : ''),
                      'aria-pressed': isCompared,
                      'aria-label': compareLabel,
                      title: compareLabel,
                      onClick: function toggleCardCompare() { toggleCompare(style); },
                    }, h(CompareGlyph, { size: 14 }))
                  );
                })
              )
            );
          });

      const replacingStyle = compareOpen && replaceSlot !== null && compareSlugs[replaceSlot] ? STYLE_BY_SLUG[compareSlugs[replaceSlot]] : null;
      const list = h('div', { className: 'dsp-list' },
        replacingStyle
          ? h('div', { className: 'dsp-replace-note', role: 'status' },
              h(CompareGlyph, { size: 14 }),
              h('span', { className: 'dsp-replace-text' }, t('compareReplacing', { name: replacingStyle.name })),
              h('button', { type: 'button', className: 'dsp-btn dsp-btn-sm', onClick: cancelReplace }, t('compareReplaceCancel'))
            )
          : null,
        isFiltered && groups.length > 0
          ? h('p', { className: 'dsp-result-note' }, t('results', { count: filteredStyles.length }))
          : null,
        listContent
      );

      let detail;
      if (comparing) {
        detail = h('aside', { ref: detailRef, className: 'dsp-detail has-view is-compare', 'aria-label': t('compareViewLabel') },
          h('div', { className: 'dsp-detail-card dsp-compare-card' },
            h('div', { className: 'dsp-compare-head' },
              h('h2', { className: 'dsp-compare-title' }, t('compareTitle')),
              h('div', { className: 'dsp-compare-controls' },
                h('button', { type: 'button', className: 'dsp-btn dsp-btn-sm', disabled: compareSlugs.length < 2, onClick: swapCompare }, t('compareSwap')),
                h('button', { type: 'button', className: 'dsp-btn dsp-btn-sm', onClick: clearCompare }, t('compareClear')),
                h('button', { type: 'button', className: 'dsp-btn dsp-btn-sm', onClick: exitCompare }, t('compareExit'))
              )
            ),
            h('div', { className: 'dsp-compare-grid' },
              [0, 1].map(function renderCompareColumn(index) {
                const slug = compareSlugs[index];
                const style = slug ? STYLE_BY_SLUG[slug] : null;
                if (!style) {
                  return h('div', { key: 'compare-empty-' + index, className: 'dsp-compare-placeholder' }, t('compareNeedTwo'));
                }
                const cat = CATEGORY_BY_KEY[style.category];
                const palette = palettes[style.slug] || [];
                return h('div', { key: 'compare-col-' + style.slug, className: 'dsp-compare-col' },
                  brokenPreviews[style.slug]
                    ? h('div', { className: 'dsp-preview dsp-preview-fallback' }, t('previewFailed'))
                    : h('div', { className: 'dsp-preview' },
                        h('img', {
                          src: '/design-style-picker/preview?slug=' + encodeURIComponent(style.slug),
                          alt: t('previewAlt', { name: style.name }),
                          loading: 'lazy',
                          onError: function markComparePreviewBroken() { markPreviewBroken(style.slug); },
                        })
                      ),
                  h('h3', { className: 'dsp-compare-name' }, style.name),
                  h('div', { className: 'dsp-compare-meta' },
                    h('code', { className: 'dsp-detail-slug' }, style.slug),
                    h('span', { className: 'dsp-cat-badge' }, categoryLabel(cat, language))
                  ),
                  h('p', { className: 'dsp-compare-desc', title: style.description }, descFor(style)),
                  h('div', { className: 'dsp-compare-foot' },
                    palette.length > 0
                      ? h('div', { className: 'dsp-palette', role: 'img', 'aria-label': t('comparePaletteLabel', { name: style.name }) },
                          h('span', { className: 'dsp-palette-label', 'aria-hidden': true }, t('comparePalette')),
                          palette.map(function renderSwatch(item, swatchIndex) {
                            return h('span', {
                              key: item.hex + '-' + swatchIndex,
                              className: 'dsp-palette-swatch',
                              style: { background: item.hex },
                              title: (item.key ? item.key + ' ' : '') + item.hex,
                            });
                          })
                        )
                      : null,
                    h('div', { className: 'dsp-compare-actions' },
                      h('button', { type: 'button', className: 'dsp-btn', 'aria-label': t('compareReplaceLabel', { name: style.name }), onClick: function replaceThis() { startReplace(index); } }, t('compareReplace')),
                      h('button', { type: 'button', className: 'dsp-btn', 'aria-label': t('compareRemoveLabel', { name: style.name }), onClick: function removeThis() { removeFromCompare(style.slug); } }, t('compareRemoveButton'))
                    )
                  )
                );
              })
            )
          )
        );
      } else if (viewed) {
        const viewedCategory = CATEGORY_BY_KEY[viewed.category];
        const viewedMeta = zhMetaOf(viewed.slug);
        const viewedZh = viewedMeta && viewedMeta.zhDesc ? viewedMeta : null;
        const linkCopied = copyFeedback && copyFeedback.target === 'link' && copyFeedback.ok;
        const linkFailed = copyFeedback && copyFeedback.target === 'link' && !copyFeedback.ok;
        const bodyCopied = copyFeedback && copyFeedback.target === 'body' && copyFeedback.ok;
        const promptCopied = copyFeedback && copyFeedback.target === 'prompt' && copyFeedback.ok;
        const copyLabel = linkCopied ? t('copied') : linkFailed ? t('copyFailed') : t('copyLink');
        const bodyLabel = pendingCopy === 'body' ? t('loading') : bodyCopied ? t('copied') : t('copyBody');
        const promptLabel = pendingCopy === 'prompt' ? t('loading') : promptCopied ? t('copied') : t('copyPrompt');
        const downloadLabel = downloadState === 'working' ? t('downloading') : downloadState === 'done' ? t('downloaded') : t('download');
        detail = h('aside', { ref: detailRef, className: 'dsp-detail has-view', 'aria-label': t('detailRegion') },
          h('div', { className: 'dsp-detail-card' },
            h('div', { className: 'dsp-detail-head' },
              h('div', { className: 'dsp-mark', 'aria-hidden': true }, styleInitial(viewed.name)),
              h('div', { className: 'dsp-detail-titles' },
                h('h2', { className: 'dsp-detail-name' }, viewed.name),
                h('div', { className: 'dsp-detail-meta' },
                  h('code', { className: 'dsp-detail-slug' }, viewed.slug),
                  h('span', { className: 'dsp-cat-badge' }, categoryLabel(viewedCategory, language)),
                  h('button', {
                    type: 'button',
                    className: 'dsp-btn dsp-compare-toggle' + (viewedInCompare ? ' is-active' : ''),
                    'aria-pressed': viewedInCompare,
                    'aria-label': viewedInCompare
                      ? t('compareRemoveLabel', { name: viewed.name })
                      : t('compareAddLabel', { name: viewed.name }),
                    onClick: function toggleViewedCompare() { toggleCompare(viewed); },
                  }, h(CompareGlyph, { size: 13 }), viewedInCompare ? t('compareRemove') : t('compareAdd'))
                )
              )
            ),
            brokenPreviews[viewed.slug]
              ? h('div', { className: 'dsp-preview dsp-preview-fallback' }, t('previewFailed'))
              : h('div', { className: 'dsp-preview' },
                  h('img', {
                    src: '/design-style-picker/preview?slug=' + encodeURIComponent(viewed.slug),
                    alt: t('previewAlt', { name: viewed.name }),
                    loading: 'lazy',
                    onError: function markViewedPreviewBroken() { markPreviewBroken(viewed.slug); },
                  })
                ),
            h('div', { className: 'dsp-section-label' }, t('about')),
            h('p', { className: 'dsp-description', title: viewed.description }, viewedZh ? viewedZh.zhDesc : viewed.description),
            viewedZh ? h('div', { className: 'dsp-detail-tags', role: 'group', 'aria-label': t('tagsLabel') },
              h('span', { className: 'dsp-tag' }, t('tagGroupTheme') + ' ' + themeTextFor(viewedZh.theme)),
              h('span', { className: 'dsp-tag' }, t('tagGroupMood') + ' ' + viewedZh.mood.join(' / ')),
              h('span', { className: 'dsp-tag' }, t('tagGroupScene') + ' ' + viewedZh.scene.join(' / ')),
              h('span', { className: 'dsp-tag' }, t('detailPrimary') + ' ' + viewedZh.primary)
            ) : null,
            viewedZh ? h('p', { className: 'dsp-desc-original', lang: 'en' },
              h('span', { className: 'dsp-orig-label' }, t('originalDescription')),
              ' ' + viewed.description
            ) : null,
            h('div', { className: 'dsp-section-label' }, t('rawLink')),
            h('a', { className: 'dsp-url', href: viewed.url, target: '_blank', rel: 'noreferrer noopener' }, viewed.url),
            h('div', { className: 'dsp-actions', role: 'group', 'aria-label': t('actionsLabel') },
              h('div', { className: 'dsp-action-row' },
                h('button', {
                  type: 'button',
                  className: 'dsp-btn',
                  disabled: pendingCopy !== null,
                  onClick: function copyBody() { copyDesign('body'); },
                },
                  h(CopyGlyph, { size: 14 }),
                  bodyLabel
                ),
                h('button', {
                  type: 'button',
                  className: 'dsp-btn dsp-btn-primary',
                  disabled: pendingCopy !== null,
                  onClick: function copyPrompt() { copyDesign('prompt'); },
                },
                  h(PromptGlyph, { size: 14 }),
                  promptLabel
                )
              ),
              h('div', { className: 'dsp-action-row' },
                h('button', { type: 'button', className: 'dsp-btn', onClick: copyLink },
                  h(CopyGlyph, { size: 14 }),
                  copyLabel
                ),
                h('button', {
                  type: 'button',
                  className: 'dsp-btn',
                  disabled: downloadState === 'working',
                  onClick: downloadDesign,
                },
                  h(DownloadGlyph, { size: 14 }),
                  downloadLabel
                )
              ),
              downloadState === 'error'
                ? h('p', { className: 'dsp-download-error' }, t('downloadFailed'))
                : null
            )
          )
        );
      } else {
        detail = h('aside', { ref: detailRef, className: 'dsp-detail', 'aria-label': t('detailRegion') },
          h('div', { className: 'dsp-detail-empty' },
            h('div', { className: 'dsp-empty-icon' }, h(PaletteGlyph, { size: 26 })),
            h('h2', null, t('empty.title')),
            h('p', null, t('empty.body'))
          )
        );
      }

      return h('div', { className: 'dsp-root' },
        h('style', null, CSS),
        header,
        h('main', { className: 'dsp-content' + (comparing ? ' is-comparing' : '') }, list, detail),
        compareSlugs.length > 0
          ? h('div', { className: 'dsp-compare-bar', role: 'region', 'aria-label': t('compareBarLabel') },
              h('div', { className: 'dsp-compare-slots', role: 'group' },
                [0, 1].map(function renderCompareSlot(index) {
                  const slug = compareSlugs[index];
                  const style = slug ? STYLE_BY_SLUG[slug] : null;
                  if (!style) {
                    return h('div', { key: 'compare-slot-empty-' + index, className: 'dsp-compare-slot is-empty', role: 'group', 'aria-label': t('compareSlotLabel', { index: index + 1 }) }, t('compareSlotEmpty'));
                  }
                  return h('div', { key: 'compare-slot-' + style.slug, className: 'dsp-compare-slot', role: 'group', 'aria-label': t('compareSlotLabel', { index: index + 1 }) },
                    h('span', { className: 'dsp-compare-slot-name' }, style.name),
                    h('button', {
                      type: 'button',
                      className: 'dsp-compare-slot-remove',
                      'aria-label': t('compareRemoveLabel', { name: style.name }),
                      title: t('compareRemoveLabel', { name: style.name }),
                      onClick: function removeCompareSlot() { removeFromCompare(style.slug); },
                    }, h(CloseGlyph, { size: 10 }))
                  );
                }),
                compareSlugs.length === 1
                  ? h('span', { className: 'dsp-compare-need', role: 'status' }, t('compareNeedTwo'))
                  : null
              ),
              h('div', { className: 'dsp-compare-bar-actions' },
                h('button', {
                  type: 'button',
                  className: 'dsp-btn dsp-btn-sm dsp-btn-primary',
                  disabled: compareSlugs.length < 2,
                  'aria-pressed': compareOpen,
                  onClick: openCompare,
                }, h(CompareGlyph, { size: 14 }), t('compareStart')),
                h('button', { type: 'button', className: 'dsp-btn dsp-btn-sm', onClick: clearCompare }, t('compareClear'))
              )
            )
          : null,
        toast
          ? h('div', { className: 'dsp-toast', role: 'status', 'aria-live': 'polite' }, toast)
          : null,
        manualCopy
          ? h('div', {
              className: 'dsp-modal',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-label': t('manualCopyTitle'),
              onClick: function closeOnBackdrop(event) { if (event.target === event.currentTarget) setManualCopy(null); },
            },
              h('div', { className: 'dsp-modal-card' },
                h('h3', { className: 'dsp-modal-title' }, t('manualCopyTitle')),
                h('p', { className: 'dsp-modal-hint' }, t('manualCopyHint')),
                h('textarea', {
                  ref: manualTextareaRef,
                  className: 'dsp-manual-textarea',
                  readOnly: true,
                  value: manualCopy.text,
                  rows: 12,
                  onFocus: function selectAll(event) { if (event.target && typeof event.target.select === 'function') event.target.select(); },
                }),
                h('div', { className: 'dsp-modal-actions' },
                  h('button', { type: 'button', className: 'dsp-btn', onClick: function closeManualCopy() { setManualCopy(null); } }, t('manualCopyClose'))
                )
              )
            )
          : null
      );
    }

    function apply(ctx) {
      const readActiveLocale = function readActiveLocale() {
        try {
          const service = ctx.locale;
          const snapshot = service && typeof service.getSnapshot === 'function'
            ? service.getSnapshot()
            : service && typeof service.getLocale === 'function' ? service.getLocale() : null;
          if (snapshot && typeof snapshot === 'object' && snapshot.active) activeSidebarLocale = String(snapshot.active);
          else if (typeof snapshot === 'string' && snapshot) activeSidebarLocale = snapshot;
        } catch (error) {}
      };
      readActiveLocale();
      ctx.effect(function subscribeLocale() {
        const unsubscribe = ctx.locale && typeof ctx.locale.subscribe === 'function'
          ? ctx.locale.subscribe(readActiveLocale)
          : null;
        return function cleanup() { if (typeof unsubscribe === 'function') unsubscribe(); };
      }, 'design-style-picker: active locale');
      ctx.effect(function registerDictionary() {
        return ctx.locale.register(NS, DICT);
      }, 'design-style-picker: dictionaries');

      ctx.slots.inject('main', function registerPage() {
        return ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
          inject: function injectProps() { return { locale: ctx.locale }; },
        }, DesignStylePage);
      });

      ctx.slots.inject('sidebar.panellist', function registerSidebarEntry() {
        return ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 34,
          locale: NS,
          label: function panelLabel() { return makeTranslator(detectLanguage())('panel.label'); },
        }, PanelIcon);
      });
    }

    return { inject: ['slots', 'locale'], apply: apply };
  },
});
