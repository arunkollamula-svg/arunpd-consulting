// ─────────────────────────────────────────────────────────────────────────────
// Featured projects
//
// TO ADD A PROJECT: copy one object below, give it a unique `slug`, and fill in
// the fields. It automatically appears on the homepage (if `featured: true`),
// on /projects, gets its own page at /projects/<slug>, and is added to the
// sitemap on the next build.
//
// `status` MUST honestly reflect the project's maturity:
//   'working'      → Working implementation (runs end-to-end today)
//   'prototype'    → Prototype (functional core, not production-hardened)
//   'architecture' → Architecture demonstration (reference design / partial build)
//   'concept'      → Concept (design and thinking, not yet built)
//
// `visual` picks the generated architecture preview: 'rag' | 'ops' | 'agents' | 'knowledge' | 'sovereign'
// Optional: `image: '/projects/my-shot.webp'` to show a real screenshot instead.
// `links` — add real URLs only: { demo: 'https://…', repo: 'https://…', caseStudy: 'https://…' }
// ─────────────────────────────────────────────────────────────────────────────

export const projectStatus = {
  working: { label: 'Working Implementation', tone: 'emerald' },
  prototype: { label: 'Prototype', tone: 'electric' },
  architecture: { label: 'Architecture Demonstration', tone: 'violet' },
  concept: { label: 'Concept', tone: 'slate' },
}

export const projects = [
  {
    slug: 'amana-ai',
    title: 'AMANA AI',
    tagline: 'Islamic Banking Intelligence & Governance Copilot',
    status: 'prototype',
    featured: true,
    visual: 'rag',
    domain: 'Islamic Banking · Governance',
    summary:
      'A RAG-based copilot that helps Islamic banking teams find, interpret and apply Shariah-compliant policy and product knowledge — with every answer traced back to its source.',
    description: [
      'Islamic financial institutions operate under a dense, layered body of guidance: Shariah board resolutions, regulatory circulars, internal policies and product structures. Finding the authoritative answer to a question often means searching across many documents and interpreting them consistently.',
      'AMANA AI explores how retrieval-augmented generation can serve as a governance copilot for this domain: grounding every response in the institution’s own approved documents, citing the source passages, and keeping a clear separation between retrieved knowledge and generated explanation.',
    ],
    capabilities: [
      'RAG-based knowledge retrieval over policy and governance documents',
      'Shariah-compliant financial knowledge assistance',
      'AI-powered policy intelligence and cross-document comparison',
      'Source-cited answers to support review and auditability',
    ],
    architecture: [
      'Document ingestion and chunking pipeline',
      'Embedding and vector index',
      'Retriever with metadata filtering',
      'LLM answer synthesis with citations',
      'Governance-focused prompt and guardrail layer',
    ],
    stack: ['Python', 'LLM', 'RAG', 'Vector Database', 'Embeddings', 'Semantic Search'],
    links: {},
  },
  {
    slug: 'paymentops-ai',
    title: 'PaymentOps AI',
    tagline: 'AI-powered payment operations intelligence',
    status: 'prototype',
    featured: true,
    visual: 'ops',
    domain: 'Payments · Operations',
    summary:
      'An operations assistant that applies years of payment-integration experience to troubleshooting, transaction investigation and repetitive operational work.',
    description: [
      'Payment operations teams spend much of their time diagnosing failed or disputed transactions, interpreting gateway response codes, matching records across systems and answering the same questions repeatedly.',
      'PaymentOps AI combines domain knowledge of payment flows (gateways, card schemes, wallets and local networks) with an LLM-driven assistant that can explain failures, suggest next steps and automate routine operational checks.',
    ],
    capabilities: [
      'Payment troubleshooting assistance across gateway and scheme responses',
      'Operational automation for routine investigation steps',
      'Intelligent financial operations guidance for support teams',
      'Knowledge capture of payment-integration runbooks',
    ],
    architecture: [
      'Payment knowledge base and runbooks',
      'Transaction-context retrieval',
      'LLM reasoning and explanation layer',
      'Tool calls for operational lookups',
      'Human review for any action with financial impact',
    ],
    stack: ['Python', 'LLM', 'AI Agents', 'Tool Calling', 'Payment APIs', 'PostgreSQL'],
    links: {},
  },
  {
    slug: 'enterprise-ai-agents',
    title: 'Enterprise AI Agents',
    tagline: 'Custom agent architectures, tool integrations and workflow automation',
    status: 'architecture',
    featured: true,
    visual: 'agents',
    domain: 'Agentic AI · Automation',
    summary:
      'Reference architectures for tool-calling and multi-agent systems that plug into enterprise APIs — designed around permissions, observability and human approval.',
    description: [
      'Most enterprise processes span several systems and require judgement at specific points. Agentic AI is useful there only if agents are constrained, observable and safely integrated.',
      'This work demonstrates agent patterns — a planner/orchestrator coordinating specialised agents, each with scoped tools — along with the integration, logging and approval layers needed to run them responsibly in an enterprise context.',
    ],
    capabilities: [
      'Planner / orchestrator with specialised sub-agents',
      'Tool-calling against enterprise and third-party APIs',
      'Workflow automation with human-in-the-loop checkpoints',
      'Execution tracing and audit logging',
    ],
    architecture: [
      'Orchestrator agent',
      'Specialised task agents with scoped tools',
      'Enterprise API / system connectors',
      'Memory and state store',
      'Approval, logging and monitoring layer',
    ],
    stack: ['Python', 'LLM', 'Multi-Agent Systems', 'Tool Calling', 'REST APIs', 'Redis'],
    links: {},
  },
  {
    slug: 'rag-knowledge-assistant',
    title: 'RAG Knowledge Assistant',
    tagline: 'Enterprise document intelligence',
    status: 'prototype',
    featured: true,
    visual: 'knowledge',
    domain: 'Knowledge · Document AI',
    summary:
      'A document intelligence assistant that combines vector search with contextual LLM responses, so teams can ask questions across large document collections.',
    description: [
      'Enterprise knowledge is scattered across PDFs, wikis, contracts and procedures. Keyword search finds documents; it rarely finds answers.',
      'The RAG Knowledge Assistant ingests document collections, indexes them for semantic and hybrid search, and produces contextual answers with references back to the original passages.',
    ],
    capabilities: [
      'Multi-document question answering',
      'Vector and hybrid (semantic + keyword) search',
      'Contextual AI responses with source references',
      'Pluggable ingestion for common document formats',
    ],
    architecture: [
      'Ingestion, parsing and chunking',
      'Embedding model and vector store',
      'Hybrid retriever and re-ranking',
      'Context assembly',
      'LLM response with references',
    ],
    stack: ['Python', 'LLM', 'RAG', 'Vector Database', 'Hybrid Search', 'PostgreSQL'],
    links: {},
  },
  {
    slug: 'sovereign-ai-infrastructure',
    title: 'Sovereign AI Infrastructure',
    tagline: 'Private, self-hosted LLM deployment concepts',
    status: 'concept',
    featured: true,
    visual: 'sovereign',
    domain: 'Sovereign AI · Infrastructure',
    summary:
      'An architecture concept for running LLMs and RAG entirely inside an organisation’s own boundary — on-premises, private cloud or air-gapped.',
    description: [
      'Banks, government bodies and energy companies often cannot send sensitive data to public AI APIs. They need the capability of modern LLMs without giving up control over data, models or infrastructure.',
      'This concept outlines a sovereign AI stack: open-source models served on private Kubernetes, a private vector store, identity-aware access, and full observability — all deployable within a data-residency boundary.',
    ],
    capabilities: [
      'Private LLM deployment on self-managed infrastructure',
      'Secure, self-hosted AI architecture',
      'Data residency and air-gapped deployment options',
      'Open-source model hosting and evaluation',
    ],
    architecture: [
      'Private Kubernetes cluster',
      'Self-hosted open-source LLM serving',
      'Private vector database',
      'Identity, access control and audit',
      'Monitoring inside the sovereign boundary',
    ],
    stack: ['Kubernetes', 'Docker', 'Open-Source LLMs', 'Linux', 'Terraform', 'Private Cloud'],
    links: {},
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
