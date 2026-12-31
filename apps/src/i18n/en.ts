/*
=============================================================================
파일명: en.ts
경로: apps/src/i18n/en.ts
목적: 공식 사이트의 영어 문구를 관리함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-27
=============================================================================
*/
import type { Messages } from './ko';

export const en: Messages = {
  nav: {
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    brand: 'Artiordex',
    title: 'Artiordex | AI that connects data and work',
    skip: 'Skip to content',
    main: 'Main navigation',
    language: 'Choose language',
    contact: 'Contact',
    close: 'Close menu',
    open: 'All menus',
    all: 'All pages',
    submenu: (label: string) => `${label} submenu`,
  },
  areas: {
    data: {
      title: 'Data collection and management',
      description:
        'Collect web pages and attachments by source. Standardize columns and formats across files and connect projects with the organizations behind them.',
      example:
        'Combine grants from several agencies into one table with a link back to each original notice.',
    },
    quality: {
      title: 'Data quality assessment',
      description:
        'Check extracted tables and figures against original documents. Connect public APIs and internal tools to flag mismatches and locate the source.',
      example:
        'When a deadline differs across a notice and its attachment, reviewers can open the relevant page and row.',
    },
    automation: {
      title: 'AI workflow automation',
      description:
        'Turn verified material into draft documents and video timelines. Break recurring tasks into steps and keep a record of reviews and approvals.',
      example:
        'Fill a project plan with verified eligibility criteria and send unresolved budget items to a reviewer.',
    },
  },
  pages: {
    solutions: 'Solutions',
    solutionsIntro: 'Explore Artiordex software for each step of your workflow.',
    catalog: 'All solutions',
    useCase: 'Use case',
    business: 'Business',
    businessIntro: 'We collect and verify information for use in everyday work.',
    technology: 'Technology',
    technologyIntro: 'See how evidence stays connected to a document from source to final review.',
    analysis: 'Document analysis',
    verification: 'Data verification',
    agents: 'AI agents',
    company: 'Company',
    companyIntro: 'We build AI software for enterprise documents and data.',
    overview: 'Overview',
    principles: 'Our principles',
    identity: 'Brand identity',
    news: 'News',
    newsIntro: 'News and brand stories from Artiordex.',
    updates: 'Company news',
    guides: 'Guides',
    contactIntro: 'Talk to us about adopting a solution or working together.',
    email: 'Email us',
    faq: 'FAQ',
  },
  home: {
    explore: 'Explore products',
    news: 'Artiordex news',
    allNews: 'All news',
  },
  hero: {
    collect: {
      label: 'Data',
      title: 'Scattered sources,',
      accent: 'one clear draft',
      detail:
        'Artiordex AI brings your research and documents together in a draft you can trace back to its sources.',
      action: 'See products',
    },
    automate: {
      label: 'Automation',
      title: 'AI checks the draft.',
      accent: 'You decide.',
      detail:
        'AI flags differences between sources in your draft. Your team reviews the details and makes the call.',
      action: 'Automation',
    },
    connect: {
      label: 'Tools',
      title: 'Your tools,',
      accent: 'connected',
      detail: 'Connect the tools that collect, check and draft information in the order your team works.',
      action: 'Technology',
    },
    name: 'Artiordex highlights',
    carousel: 'carousel',
    example: 'See example',
    choose: 'Choose scene',
    previous: 'Previous slide',
    play: 'Play slideshow',
    pause: 'Pause slideshow',
    next: 'Next slide',
  },
  products: {
    featured: 'Featured products',
    filter: 'Filter by business area',
    all: 'All',
    inquiry: (name: string) => `${name} inquiry`,
    close: 'Close details',
    input: 'Inputs',
    output: 'Output',
    example: 'Example',
    contact: 'Contact us',
    kpick: {
      category: 'Web collection',
      description:
        'Collect public notices and reports from the web. Keep the original URL alongside the text and attachments so you can revisit the source.',
      input: 'Public URLs and search criteria',
      output: 'Page text, files and source URLs',
      example: 'Save a grant notice together with its application form.',
    },
    kdq: {
      category: 'Data quality checks',
      description:
        'Check extracted values and table structures against the source. Reviewers can trace each flagged item to its page and row.',
      input: 'Source files, extracted tables and text',
      output: 'Findings and source locations',
      example: 'Flag a deadline that differs between a notice and an attached table.',
    },
    kdoc: {
      category: 'Document drafting and review',
      description:
        'Draft documents using your template and reviewed sources. Revisit the evidence for each section and edit items that still need review.',
      input: 'Templates, sources and review notes',
      output: 'An editable draft with citations',
      example: 'Cite eligibility criteria in a business plan and flag the budget for review.',
    },
    kdata: {
      category: 'Data preparation',
      description:
        'Inspect column names and value formats across files. Standardize data from different sources before analysis.',
      output: 'Clean datasets and diagnostics',
      example: 'Align column names and dates across monthly spreadsheets.',
    },
    kgraph: {
      category: 'Public data exploration',
      description:
        'Explore links between agencies, programs and public datasets. Start from a topic and find related resources.',
      input: 'Open data catalogs, agencies and programs',
      output: 'Connections between entities and datasets',
      example: 'Find statistics published by the agency behind a grant.',
    },
    kmcp: {
      category: 'API and tool integration',
      description:
        'Connect public APIs and local tools. Select the tools available to each project and inspect their responses.',
      input: 'Public APIs and MCP tools',
      output: 'Tool calls and responses',
      example: 'Query a public data API approved for a project and inspect the response.',
    },
    kflow: {
      category: 'Workflow and agent automation',
      description:
        'Assign stages of recurring work to AI agents and people. Keep a record of execution, review and final approval.',
      input: 'Steps, owners and review criteria',
      output: 'Execution history and review results',
      example: 'Route a draft to an independent reviewer before requesting final approval.',
    },
    kmotion: {
      category: 'Video production and editing',
      description:
        'Break a script into scenes, pair them with visuals and create a video project with editable timing and sequence.',
      input: 'Script, assets and storyboard',
      output: 'An editable video timeline',
      example: 'Sequence screen recordings to match a product introduction script.',
    },
  },
  workflow: {
    eligible: 'Eligibility',
    age: 'Companies up to 3 years old',
    page: 'Notice, p. 3',
    period: 'Application period',
    dates: 'May 1 – May 31',
    row: 'Annex, row 2',
    budget: 'Budget',
    pending: 'Guidelines pending',
    review: 'Review',
    notice: 'Startup grant notice',
    attached: 'Original notice and attachments',
    pdf: 'Startup grant notice',
    sheet: 'Key dates and required documents',
    form: 'Business plan template',
    results: 'Eligibility review',
    verified: '2 verified · 1 pending review',
    draft: 'Business plan draft',
    overview: 'Overview and eligibility',
    applicants: 'Companies up to three years old',
    timing: ' can apply from May 1 to May 31.',
    checkBudget: 'Verify budget guidelines before completing this section',
    collect: 'Collect files',
    collectDetails: 'Save the notice, schedule and template with their source URL.',
    verify: 'Verify requirements',
    verifyDetails: 'Check eligibility and dates against the notice, leaving budget details open for review.',
    write: 'Draft a plan',
    writeDetails: 'Cite the two verified items and mark what to check before drafting the budget.',
    titleStart: 'From grant notice',
    titleEnd: 'to business plan',
    steps: 'Workflow steps',
    sample: 'Illustrative example',
  },
  company: {
    areas: 'Business areas',
    more: 'Learn more',
    related: 'Related solutions',
    source: 'Retain the source',
    sourceText:
      'Keep the original address with collected files and record where each extracted value came from.',
    compare: 'Show discrepancies',
    compareText: 'When sources disagree, show the item for review alongside the original.',
    control: 'Keep people in control',
    controlText:
      'AI prepares a draft. People review the evidence and pass review notes and approvals to the next person.',
    title: 'From original source to final document',
    mission:
      'Artiordex develops enterprise AI software for collecting information, checking data quality and drafting documents.',
    purpose:
      'We design our tools so the next person can see where a figure came from, who reviewed it and what informed the decision.',
    business: 'Our business',
    owl: 'Our owl combines blue plumage, a white wing and a distinctive pair of eyes in a compact symbol.',
    brand: 'Brand news',
  },
  technology: {
    analysis:
      'Identify rows, columns and paragraph order. Keep each extracted value linked to its original page and location.',
    analysisExample:
      'Each requirement carries a reference to the relevant passage in the notice or a row in the attachment.',
    verification:
      'Compare values and formats across documents so reviewers can go straight to discrepancies.',
    verificationExample:
      'Review both sources when one document states a budget in won and another in thousands of won.',
    agents:
      'Assign collection and drafting to AI agents while keeping people in charge of review and approval.',
    agentsExample: 'Route items in the draft without a source to the person reviewing the plan.',
    stop: 'Stop motion',
    play: 'Play motion',
    example: 'View use case',
  },
  news: {
    siteTitle: 'Find solutions by business area on our redesigned website',
    siteIntro:
      'Explore three areas of our work on the Artiordex website. We cover data collection and management, data quality assessment and AI workflow automation.',
    siteDetails:
      'Choose an area under Solutions. Open a product to see its inputs, outputs and an example of how to use it.',
    solutions: 'Explore solutions',
    owlTitle: 'Meet the Artiordex owl',
    owlIntro:
      'We introduced the owl on the Artiordex website. You can find it in the top corner of the page and on the browser tab.',
    owlDetails:
      'White eyes and a white wing stand out against blue and cyan plumage. A solid fill keeps the wing visible against dark backgrounds.',
    identity: 'Our brand',
    update: 'News',
    guide: 'Guide',
    back: 'All news',
  },
  grant: {
    title: 'From grant notice to first draft in three steps',
    first:
      'Start with the sample startup grant. Use Kpick to collect the notice, schedule and application template together with the original URL.',
    second:
      'In KDQ, check eligibility on page three and the deadline in row two of the attachment. Leave the budget for review until the guidelines are available.',
    third:
      'Use Kdoc to draft the requirements section. Follow the numbered references to locate the evidence for each statement.',
    action: 'Try the example',
  },
  contact: {
    title: 'Work with Artiordex',
    description: 'Tell us about your workflow and the output you need. We’ll help you choose a solution.',
    action: 'Contact us',
    choose: 'How do I choose a product?',
    chooseAnswer:
      'Describe your source files, recurring task and desired output. For example, you may need to extract eligibility requirements from PDF notices into a table.',
    files: 'Do I need to send the original files?',
    filesAnswer:
      'A description of the work and file types is enough for an initial inquiry. Please leave out confidential information and personal data.',
    together: 'Can I see how the solutions work together?',
    togetherAnswer:
      'The Solutions page shows how Kpick, KDQ and Kdoc work together to collect notices, verify information and create a draft.',
    instructions: 'Please include your organization, the task and the output you need.',
    copy: 'Copy email address',
    copied: 'Email copied',
    copyManually: 'Select and copy the address above',
    faq: 'Frequently asked questions',
    example: 'See example',
  },
  footer: {
    links: 'Footer navigation',
    quick: 'Quick links',
    top: 'Back to top',
    rights: 'All rights reserved.',
  },
  meta: {
    description:
      'Artiordex builds AI software to collect web sources, verify data and draft business documents.',
  },
  insights: {
    title: 'Insights',
    description: 'Learn how to check data and simplify recurring work through practical examples.',
    all: 'All insights',
    checks: 'Data checks',
    workflows: 'Automation',
  },
  units: {
    title: 'Same budget, different figures?',
    first:
      'A notice lists 3,000,000 won. The attached table shows 3,000. Before editing a cell, look for the unit above the table.',
    second:
      'If the table is in thousands of won, the amounts match. Multiply 3,000 by 1,000 in a separate column. Keep the original value and unit so a colleague can check the calculation.',
    third:
      'If the unit is missing, leave the conversion open. Flag the item with its source page and row for review.',
  },
  handoff: {
    title: 'When should a person review an AI draft?',
    first:
      'Imagine your team shares a weekly list of grant notices. Automate the collection of titles, links and deadlines, then add a review step before sharing the list.',
    second:
      'If the notice and the attachment disagree, show both dates and sources side by side. The reviewer can check for an amendment and record which date they chose and why.',
    third:
      'Keep unresolved notices on a pending list. Start with that list next week so the team can follow up without rereading every notice.',
  },
  film: {
    kinetic: ['Make complexity', 'simple.', 'Bring uncertainty', 'into focus.', 'Turn ideas', 'into action.', 'We start where', 'society falls short.', 'We use technology to change daily life.'],
    title: 'Artiordex brand film',
    chapters: 'Choose a scene',
    captions: [
      'The world is full of\ninformation.',
      'Connecting data\nfrom every source.',
      'Making information\nmore trustworthy.',
      'Complex work,\nmade simple.',
      'Connecting technology\nfor what comes next.',
      'Connecting data.\nChanging how work gets done.',
    ],
    play: 'Play brand film',
    pause: 'Pause brand film',
    replay: 'Replay brand film',
    expand: 'View full screen',
    collapse: 'Exit full screen',
    owlTitle: 'Artiordex owl mark animation',
    owlChapters: [
      'Awakening',
      'Wings unfold',
      'Flight through data',
      'Connecting information',
      'Return to the mark',
      'Awaken again',
    ],
    dustTitle: 'The Artiordex owl in motion',
    dustChapters: [
      'Logo',
      'Particles disperse',
      'Particle waves',
      'Spiral flight',
      'Gathering into the owl',
      'Logo restored',
    ],
    liveTitle: 'From data to strategy | Artiordex',
    liveCaptions: [
      'Gather your data\nin one place',
      'See what matters\nwith AI',
      'Automate\nreport writing',
      'Shape strategy\ntogether',
      'Artiordex',
    ],
    decisionTitle: 'From data to decisions | Artiordex',
    decisionCaptions: [
      'Gather the world’s\ninformation',
      'Find patterns\nin the data',
      'Compare\npossibilities',
      'Shape strategy\ntogether',
      'Artiordex',
    ],
    decisionSteps: ['Market insight', 'Pilot launch', 'Scale up'],
  },
};
