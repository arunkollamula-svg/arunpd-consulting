// Region landing pages (/locations/<slug>). They describe how the same services are delivered to
// teams in each region: no client names, offices or results are claimed.
// To add a region: add an entry here; the route, sitemap and pre-rendered page follow automatically.

export const regions = [
  {
    slug: 'usa',
    name: 'United States',
    short: 'the US',
    seoTitle: 'AI Consultant for US Companies — AI Agents, RAG & Cloud',
    description:
      'Applied AI engineer and solutions architect helping US companies build AI agents, enterprise RAG applications, private LLM deployments and secure cloud architecture. Remote engagements with US time-zone overlap.',
    eyebrow: 'United States',
    title: 'AI agents, RAG and cloud engineering for US companies.',
    intro:
      'I work remotely with US teams that want production AI rather than experiments: agents that complete real workflows, retrieval systems grounded in your own documents, and cloud architecture that passes a security review.',
    focus: [
      {
        title: 'AI agents for real workflows',
        body: 'Multi-step agents that call your APIs and tools, with guardrails, audit logs and human approval where it matters.',
        href: '/services/ai-agents',
      },
      {
        title: 'Enterprise RAG applications',
        body: 'Assistants that answer from your knowledge base with citations, permission-aware retrieval and built-in evaluation.',
        href: '/services/rag',
      },
      {
        title: 'Private LLM deployment',
        body: 'Open-weight models hosted in your own cloud account or VPC when data cannot leave your environment.',
        href: '/services/sovereign-ai',
      },
      {
        title: 'Cloud architecture & migration',
        body: 'Well-architected AWS, Azure or GCP foundations and migrations planned around risk, cost and downtime.',
        href: '/services/cloud',
      },
    ],
    considerations: [
      'Security and privacy built in from the start, ready for your security questionnaire and vendor review.',
      'Clear separation between your data and any model provider, with options for fully private hosting.',
      'Documentation and handover so your team can run and extend the system after the engagement.',
      'FinTech and payments background for regulated, transaction-heavy environments.',
    ],
    working:
      'Engagements are remote. I work from GMT+3, which overlaps with the US East Coast morning; I schedule calls around your working day and keep progress visible asynchronously in between.',
    faqs: [
      {
        q: 'Do you work with US companies remotely?',
        a: 'Yes. Engagements are fully remote, with scheduled calls in US-friendly hours and written progress updates between them.',
      },
      {
        q: 'Can the AI system run without sending our data to a third-party model provider?',
        a: 'Yes. Where needed I deploy open-weight language models inside your own cloud account or VPC, so prompts and documents stay in your environment.',
      },
      {
        q: 'What does a first engagement usually look like?',
        a: 'A short discovery to define the problem and success criteria, followed by a time-boxed proof of concept on real data before any larger build.',
      },
    ],
  },
  {
    slug: 'europe',
    name: 'Europe & UK',
    short: 'Europe',
    seoTitle: 'Sovereign AI & GDPR-Conscious AI Development in Europe & UK',
    description:
      'Sovereign AI, private LLM and enterprise RAG development for companies in Europe and the UK: EU-region data residency, privacy-by-design architecture and AI governance in mind. Remote, with full working-day overlap.',
    eyebrow: 'Europe & United Kingdom',
    title: 'Sovereign, privacy-first AI for European and UK organisations.',
    intro:
      'European teams often need AI that keeps data in-region and can be explained to a data-protection officer. I design and build AI agents, RAG applications and private LLM deployments with residency, access control and auditability as requirements, not afterthoughts.',
    focus: [
      {
        title: 'Sovereign AI & private LLMs',
        body: 'Models and data hosted in EU or UK regions, or on your own infrastructure, so sensitive data never leaves your control.',
        href: '/services/sovereign-ai',
      },
      {
        title: 'Enterprise RAG with access control',
        body: 'Knowledge assistants that respect document permissions, cite their sources and log what was retrieved and why.',
        href: '/services/rag',
      },
      {
        title: 'AI agents with human oversight',
        body: 'Agents that automate multi-step work with approval steps, audit trails and clear limits on what they can do.',
        href: '/services/ai-agents',
      },
      {
        title: 'Sovereign cloud & migration',
        body: 'Cloud architecture and migration planned around data residency, resilience and cost.',
        href: '/services/cloud',
      },
    ],
    considerations: [
      'Architecture designed with GDPR principles in mind: data minimisation, purpose limitation and EU/UK data residency.',
      'Transparency and human oversight built into AI systems, in line with the direction of the EU AI Act.',
      'Audit logging, role-based access and documented data flows to support your compliance and DPO reviews.',
      'Experience in financial services, where privacy, security and traceability are non-negotiable.',
    ],
    working:
      'Engagements are remote. Working from GMT+3, my day overlaps fully with UK and European business hours, so calls and reviews fit naturally into your schedule.',
    faqs: [
      {
        q: 'Can you keep our data inside the EU or UK?',
        a: 'Yes. Systems can be deployed entirely in EU or UK cloud regions, or on your own infrastructure, including the language model itself.',
      },
      {
        q: 'Do you help with GDPR and the EU AI Act?',
        a: 'I design systems with these requirements in mind (data residency, access control, audit trails and human oversight) and work alongside your legal and compliance teams, who remain responsible for compliance sign-off.',
      },
      {
        q: 'Do you work with UK companies too?',
        a: 'Yes. UK and European organisations are both supported remotely, with full working-day overlap.',
      },
    ],
  },
  {
    slug: 'middle-east',
    name: 'Middle East & GCC',
    short: 'the Middle East',
    seoTitle: 'Sovereign AI & Cloud Consultant in the Middle East — Kuwait, UAE, Saudi Arabia',
    description:
      'Applied AI and sovereign cloud consultant for the Middle East and GCC: Kuwait, UAE, Saudi Arabia, Qatar, Bahrain and Oman. In-country AI, private LLMs, enterprise RAG, Islamic banking and FinTech solutions.',
    eyebrow: 'Middle East & GCC',
    title: 'Sovereign AI and cloud for the Middle East and GCC.',
    intro:
      'Based in Kuwait, I help organisations across the GCC adopt AI while keeping data in-country: private language models, enterprise RAG, AI agents and sovereign cloud architecture for banks, FinTechs, enterprises and the public sector.',
    focus: [
      {
        title: 'In-country AI & private LLMs',
        body: 'Language models deployed in local cloud regions or on-premises, so national and customer data stays within borders.',
        href: '/services/sovereign-ai',
      },
      {
        title: 'Islamic banking & FinTech AI',
        body: 'AI copilots and automation for banking, payments and Shariah-governance workflows, built with financial-services controls.',
        href: '/projects/amana-ai',
      },
      {
        title: 'Enterprise RAG & AI agents',
        body: 'Knowledge assistants and agents grounded in your policies and documents, with citations and audit trails.',
        href: '/services/rag',
      },
      {
        title: 'Sovereign cloud & migration',
        body: 'Cloud architecture and migration designed for regional data-residency rules and regulated workloads.',
        href: '/services/cloud',
      },
    ],
    considerations: [
      'Data-residency-first design, aligned with national data-protection laws across the GCC.',
      'Deep FinTech and digital-payments background, with first-hand understanding of regulated financial environments.',
      'Sovereign deployment options: local cloud regions, private cloud or on-premises GPU infrastructure.',
      'On the ground in Kuwait, in the same time zone as most of the region.',
    ],
    working:
      'Based in Kuwait (GMT+3), in the same working hours as most of the GCC. Available for engagements across the region.',
    faqs: [
      {
        q: 'Which countries do you work with?',
        a: 'Organisations across the GCC and wider Middle East, including Kuwait, the UAE, Saudi Arabia, Qatar, Bahrain and Oman.',
      },
      {
        q: 'Can AI systems run fully in-country?',
        a: 'Yes. Models, vector databases and applications can be deployed in local cloud regions or on-premises, so data does not leave the country.',
      },
      {
        q: 'Do you have experience with banking and FinTech?',
        a: 'Yes. I have 15+ years in software engineering with a focus on FinTech and digital payments, and I design AI systems with the controls regulated financial institutions expect.',
      },
    ],
  },
]

export const getRegion = (slug) => regions.find((r) => r.slug === slug)
