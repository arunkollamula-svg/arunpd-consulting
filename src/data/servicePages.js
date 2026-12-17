// Dedicated service landing pages (/services/<slug>). Each targets one search intent and links to
// the related homepage section, projects and region pages. Keep claims to real experience:
// no client names, no invented results. Projects referenced here keep their own status labels.
import { aiServices } from './services.js'
import { cloudServices } from './cloud.js'
import { fintechCapabilities, paymentRails } from './fintech.js'

const items = (id) => aiServices.find((s) => s.id === id).items

export const servicePages = [
  {
    slug: 'ai-agents',
    label: 'AI Agent Development',
    icon: 'bot',
    homeHash: 'agentic',
    seoTitle: 'AI Agent Development — Enterprise & Multi-Agent Systems',
    description:
      'AI agent development for enterprises: tool-calling and multi-agent systems that work inside your existing systems, with guardrails, audit trails and humans in the loop.',
    eyebrow: 'Agentic AI & AI Agents',
    title: [{ text: 'AI agents that do real work —' }, { text: 'safely, inside your business.', className: 'text-gradient' }],
    intro:
      'I design and build AI agents that reason over a task, call your APIs and tools, and complete multi-step work: support triage, operations checks, document workflows, financial operations. Every agent is built with clear permissions, logged actions and a human approval step where the risk calls for one.',
    useCases: [
      { title: 'Operations agents', body: 'Agents that investigate exceptions, gather context from several systems and propose or take the next action, for example in payment operations or reconciliation.' },
      { title: 'Customer support agents', body: 'Conversational agents grounded in your policies and knowledge base that resolve routine requests and hand off to people with a full summary.' },
      { title: 'Workflow automation', body: 'Agents that orchestrate multi-step business processes across APIs, databases and internal tools instead of brittle scripted automation.' },
      { title: 'Multi-agent systems', body: 'Specialised agents (research, planning, execution, review) coordinated by an orchestrator for tasks too large for a single prompt.' },
    ],
    deliverables: items('agentic'),
    approach: [
      'Start from one well-defined workflow with a measurable outcome, not a general-purpose assistant.',
      'Least-privilege tool access: agents only get the APIs and actions the task needs.',
      'Every tool call and decision is logged, so behaviour can be reviewed and audited.',
      'Human-in-the-loop approval for high-impact actions such as payments, data changes or customer messages.',
      'Evaluation sets built from real cases, so changes to prompts or models are tested before release.',
    ],
    stack: ['Python', 'LLMs (hosted & open-source)', 'Tool Calling', 'Multi-Agent Orchestration', 'REST APIs', 'Enterprise Integration', 'PostgreSQL', 'Redis'],
    projects: ['enterprise-ai-agents', 'paymentops-ai'],
    faqs: [
      { q: 'What is the difference between an AI agent and a chatbot?', a: 'A chatbot answers questions. An agent can also act: it plans steps, calls tools and APIs, checks results and continues until the task is done, within the permissions you give it.' },
      { q: 'Can AI agents work with our existing systems?', a: 'Yes. Agents integrate through your existing APIs, databases and internal services. Where no API exists, we design a safe integration layer first rather than giving the agent broad access.' },
      { q: 'How do you keep agents safe and controllable?', a: 'Limited tool permissions, input and output guardrails, full action logs and human approval for high-impact steps. Agents are tested against real scenarios before they touch production.' },
      { q: 'How do we start?', a: 'Usually with a time-boxed proof of concept on one workflow and real data. It shows what the agent can reliably do before any larger investment.' },
    ],
  },
  {
    slug: 'rag',
    label: 'RAG Development',
    icon: 'search',
    homeHash: 'genai',
    seoTitle: 'RAG Development — Enterprise Knowledge Assistants with Citations',
    description:
      'Retrieval-augmented generation (RAG) development: enterprise knowledge assistants and document intelligence that answer from your own documents, with citations your teams can verify.',
    eyebrow: 'RAG & Knowledge Intelligence',
    title: [{ text: 'Answers from your documents,' }, { text: 'with the sources to prove it.', className: 'text-gradient' }],
    intro:
      'Retrieval-augmented generation (RAG) lets a language model answer from your own policies, contracts, manuals and records instead of from general training data. I build RAG systems that retrieve the right passages, cite them, respect access rights and can run on private infrastructure when your documents cannot leave it.',
    useCases: [
      { title: 'Enterprise knowledge assistants', body: 'One place for staff to ask questions across policies, procedures and internal documentation, with links back to the exact source.' },
      { title: 'Policy and compliance intelligence', body: 'Search, compare and explain regulatory circulars and internal policies, for example in banking and Islamic finance governance.' },
      { title: 'Document processing', body: 'Extract, classify and summarise information from large document sets such as contracts, applications and reports.' },
      { title: 'Semantic and hybrid search', body: 'Search that understands meaning, combined with keyword precision, for portals, intranets and support teams.' },
    ],
    deliverables: items('rag'),
    approach: [
      'Ingestion and chunking tuned to your document types, not one generic pipeline.',
      'Hybrid retrieval (semantic plus keyword) with metadata filters and re-ranking.',
      'Answers cite their source passages, and the system says so when the documents do not contain an answer.',
      'Document-level access control, so users only retrieve what they are allowed to see.',
      'Retrieval and answer quality measured on a test set of real questions.',
    ],
    stack: ['Python', 'LLMs', 'Embeddings', 'Vector Databases', 'Hybrid Search', 'Re-ranking', 'PostgreSQL', 'Private Hosting'],
    projects: ['rag-knowledge-assistant', 'amana-ai'],
    faqs: [
      { q: 'What is RAG (retrieval-augmented generation)?', a: 'RAG combines search and a language model: the system first retrieves the most relevant passages from your documents, then the model writes an answer based on those passages and cites them.' },
      { q: 'How do you reduce hallucinations?', a: 'Answers are grounded in retrieved passages and cite them, prompts instruct the model to decline when the sources are insufficient, and quality is measured against a set of known questions.' },
      { q: 'Can a RAG system run without sending data to a public AI provider?', a: 'Yes. The embeddings, vector index and language model can all be self-hosted on your own cloud or on-premises infrastructure.' },
      { q: 'What documents can it use?', a: 'PDFs, Word and text files, web pages, wikis and database records. Scanned documents need an OCR step first.' },
    ],
  },
  {
    slug: 'generative-ai',
    label: 'Generative AI & LLM Development',
    icon: 'sparkles',
    homeHash: 'genai',
    seoTitle: 'Generative AI & LLM Application Development',
    description:
      'Generative AI and LLM application development: model selection, fine-tuning, evaluation and private deployment of production LLM applications, using hosted or open-source models.',
    eyebrow: 'Generative AI & LLM Engineering',
    title: [{ text: 'Production LLM applications,' }, { text: 'not just demos.', className: 'text-gradient' }],
    intro:
      'Getting a prompt to work once is easy. Getting an LLM application to work reliably, affordably and securely is engineering. I take generative AI from idea to production: choosing the right model, hosted or open-source, adapting it to your domain, measuring quality and deploying it where your data needs to stay.',
    useCases: [
      { title: 'Custom LLM applications', body: 'Assistants, drafting tools and internal copilots built around a specific team and workflow.' },
      { title: 'Open-source and local models', body: 'Deploy open-source LLMs on your own infrastructure when cost, latency or data control matter.' },
      { title: 'Fine-tuning and customisation', body: 'Adapt models to your terminology, formats and tasks when prompting and retrieval are not enough.' },
      { title: 'Evaluation and optimisation', body: 'Test suites, quality metrics and cost and latency tuning, so you know how the system behaves before users do.' },
    ],
    deliverables: items('genai'),
    approach: [
      'Model choice driven by the task, data sensitivity and running cost, not by hype.',
      'Prompting and retrieval first; fine-tuning only when it clearly adds value.',
      'Evaluation built in from the start, with real examples from your domain.',
      'Deployment on a hosted API, your cloud, or fully private infrastructure.',
    ],
    stack: ['Python', 'Large Language Models', 'Open-Source LLMs', 'Fine-Tuning', 'LLM Evaluation', 'Prompt & Context Engineering', 'Docker', 'Kubernetes'],
    projects: ['amana-ai', 'rag-knowledge-assistant'],
    faqs: [
      { q: 'Should we use a hosted model or an open-source model?', a: 'It depends on data sensitivity, quality needs, volume and cost. Hosted models are fastest to start; open-source models give you control and can run privately. Many systems use both.' },
      { q: 'Do we need to fine-tune a model?', a: 'Often not. Good prompting and retrieval solve most problems. Fine-tuning helps when you need a specific style, format or domain behaviour that those cannot deliver.' },
      { q: 'How do you measure quality?', a: 'With an evaluation set of real inputs and expected outcomes, automated checks and human review, run on every significant change.' },
    ],
  },
  {
    slug: 'sovereign-ai',
    label: 'Sovereign AI & Private LLMs',
    icon: 'shield',
    homeHash: 'sovereign-ai',
    seoTitle: 'Sovereign AI & Private LLM Deployment — On-Premises AI',
    description:
      'Sovereign AI consulting and private LLM deployment: self-hosted models, on-premises and air-gapped AI for banks, government and regulated organisations that need full control of their data.',
    eyebrow: 'Sovereign AI & Private AI',
    title: [{ text: 'Modern AI,' }, { text: 'without giving up control.', className: 'text-gradient' }],
    intro:
      'For banks, government bodies and regulated industries, sending sensitive data to a public AI service is often not an option. Sovereign AI means the models, data and infrastructure run where you decide: your private cloud, your data centre or a fully air-gapped environment. I design and deploy that stack end to end.',
    useCases: [
      { title: 'Self-hosted LLMs', body: 'Open-source language models served on your own GPUs or private cloud, with no data leaving your environment.' },
      { title: 'On-premises and air-gapped AI', body: 'AI platforms for networks with strict isolation, including offline model updates and internal registries.' },
      { title: 'Private RAG and assistants', body: 'Knowledge assistants over sensitive documents, built entirely on private infrastructure.' },
      { title: 'Sovereign AI strategy', body: 'Architecture, sizing and roadmap for organisations deciding what must stay in-country or on-premises.' },
    ],
    deliverables: items('sovereign-ai'),
    approach: [
      'Data residency and access requirements defined first; they shape every design decision.',
      'Open-source models and infrastructure you own, avoiding lock-in to a single provider.',
      'GPU and infrastructure sizing matched to real workloads and budgets.',
      'Security built in: network isolation, identity and access control, logging and monitoring.',
    ],
    stack: ['Open-Source LLMs', 'Kubernetes', 'Docker', 'Private Cloud', 'Vector Databases', 'Linux', 'Terraform', 'Monitoring'],
    projects: ['sovereign-ai-infrastructure', 'amana-ai'],
    faqs: [
      { q: 'What is sovereign AI?', a: 'AI systems whose models, data and infrastructure stay under your control and jurisdiction, instead of depending on an external AI provider that processes your data elsewhere.' },
      { q: 'Can open-source models match hosted AI services?', a: 'For many enterprise tasks, such as document Q&A, summarisation, classification and drafting, current open-source models perform well, especially combined with retrieval over your own data.' },
      { q: 'Can AI run fully offline?', a: 'Yes. Models, vector databases and applications can run in an air-gapped environment, with updates delivered through a controlled internal process.' },
      { q: 'What hardware is needed?', a: 'It depends on the model size and usage. We size it from your actual workload; smaller models can run on modest GPUs, while larger ones need dedicated GPU servers.' },
    ],
  },
  {
    slug: 'ai-development',
    label: 'AI Development & Consulting',
    icon: 'brain',
    homeHash: 'ai-services',
    seoTitle: 'AI Development & AI Consulting — Strategy to Production',
    description:
      'AI development and consulting: AI strategy, readiness assessment, proofs of concept, machine learning and AI-powered applications built around a measurable business problem.',
    eyebrow: 'Applied AI & AI Consulting',
    title: [{ text: 'AI that earns its place' }, { text: 'in production.', className: 'text-gradient' }],
    intro:
      'Many AI initiatives stall between an impressive demo and a system people actually use. I work from the business problem backwards: identify where AI genuinely helps, prove it quickly on real data, then build it properly, from strategy and architecture through machine learning models and AI-powered applications.',
    useCases: [
      { title: 'AI strategy and readiness', body: 'Find and prioritise the use cases worth building, based on your data, systems and constraints.' },
      { title: 'Proof of concept', body: 'A focused, time-boxed build on real data that shows feasibility and value before larger investment.' },
      { title: 'Machine learning and analytics', body: 'Predictive models, classification, NLP and computer vision integrated into your applications.' },
      { title: 'AI-powered applications', body: 'End-to-end applications with AI at the core, designed for security, scale and maintainability.' },
    ],
    deliverables: [...items('applied-ai'), ...items('consulting')],
    approach: [
      'Success criteria agreed up front, in business terms.',
      'Working software on real data early, in short iterations.',
      'Architecture that fits your existing systems, security and compliance requirements.',
      'Documentation and handover so your team can run and extend it.',
    ],
    stack: ['Python', 'Machine Learning', 'LLMs', 'NLP', 'REST APIs', 'PostgreSQL', 'Google Cloud', 'Azure', 'AWS'],
    projects: ['paymentops-ai', 'enterprise-ai-agents'],
    faqs: [
      { q: 'Where should we start with AI?', a: 'With one valuable, well-defined use case where you have the data. A short readiness assessment identifies and ranks the candidates.' },
      { q: 'What does a proof of concept include?', a: 'A clear scope, a working prototype on your real data, a measured result against the agreed success criteria and a recommendation for next steps.' },
      { q: 'Do you only advise, or also build?', a: 'Both. I can provide strategy and architecture on their own, or take the work through to a production system.' },
    ],
  },
  {
    slug: 'cloud',
    label: 'Cloud Architecture & Migration',
    icon: 'cloud',
    homeHash: 'cloud',
    seoTitle: 'Cloud Architecture, Cloud Migration & Sovereign Cloud Consulting',
    description:
      'Cloud architecture, cloud migration and sovereign cloud consulting on Google Cloud, Azure and AWS: secure, resilient infrastructure, Kubernetes and data residency by design.',
    eyebrow: 'Cloud Engineering & Sovereign Cloud',
    title: [{ text: 'Infrastructure that is secure,' }, { text: 'resilient — and yours.', className: 'text-gradient' }],
    intro:
      'AI is only as reliable as the platform underneath it. I design cloud-native architectures, plan and run phased migrations from legacy and on-premises systems, and build sovereign and hybrid cloud environments for organisations with strict data residency requirements, on Google Cloud, Microsoft Azure, AWS and private infrastructure.',
    useCases: [
      { title: 'Cloud architecture', body: 'Cloud-native platforms designed for availability, security and operability from day one.' },
      { title: 'Cloud migration', body: 'Low-risk, phased migration of applications and databases, modernising legacy systems along the way.' },
      { title: 'Sovereign and hybrid cloud', body: 'Data residency and control by design, combining private, local and public cloud where each fits.' },
      { title: 'Kubernetes and DevOps', body: 'Containers, infrastructure as code and CI/CD pipelines for repeatable, auditable delivery.' },
    ],
    deliverables: cloudServices.flatMap((s) => s.items),
    approach: [
      'Assess the current estate, dependencies and risks before moving anything.',
      'Migrate in phases with rollback plans, keeping the business running.',
      'Infrastructure as code, so environments are reproducible and reviewable.',
      'Security, monitoring and cost controls built in, not added later.',
    ],
    stack: ['Google Cloud', 'Microsoft Azure', 'AWS', 'Kubernetes', 'Docker', 'Terraform', 'Linux', 'CI/CD', 'PostgreSQL', 'Redis'],
    projects: ['sovereign-ai-infrastructure'],
    faqs: [
      { q: 'Which cloud platforms do you work with?', a: 'Google Cloud, Microsoft Azure and AWS, as well as private and on-premises infrastructure built on Kubernetes and Linux.' },
      { q: 'What is sovereign cloud?', a: 'Cloud infrastructure designed so that data, operations and control stay within a required jurisdiction or organisation, which is important for government, banking and regulated industries.' },
      { q: 'How do you avoid downtime during migration?', a: 'Through phased migration, parallel running where needed, tested rollback plans and cut-overs scheduled around the business.' },
    ],
  },
  {
    slug: 'fintech',
    label: 'FinTech & Payments',
    icon: 'landmark',
    homeHash: 'fintech',
    seoTitle: 'FinTech & Payments Engineering — Payment Gateways, Wallets & AI',
    description:
      'FinTech and payments engineering: payment gateway integration, digital wallets, transaction processing and reconciliation, combined with AI for payment operations and banking.',
    eyebrow: 'FinTech & Enterprise Solutions',
    title: [{ text: 'Where payments expertise' }, { text: 'meets modern AI.', className: 'text-gradient' }],
    intro:
      'Much of my engineering career has been in financial technology, where systems handle real money and regulation leaves no room for downtime. I build and integrate payment systems, digital wallets and banking applications, and apply AI where it helps financial operations: exception handling, reconciliation, monitoring and knowledge work.',
    useCases: [
      { title: 'Payment gateway integration', body: `Card and wallet payments integrated securely, including ${paymentRails.slice(0, 3).join(', ')} and more.` },
      { title: 'Digital wallets and banking', body: 'Wallet, account and transaction features built for security, scale and auditability.' },
      { title: 'Reconciliation automation', body: 'Automated matching and exception handling across payment providers, banks and internal ledgers.' },
      { title: 'AI for payment operations', body: 'Agents and analytics that investigate failed transactions, disputes and anomalies, with humans approving the outcome.' },
    ],
    deliverables: fintechCapabilities.map((c) => c.title),
    approach: [
      'Security and compliance requirements treated as design inputs from the start.',
      'Reliable transaction processing: idempotency, retries and full audit trails.',
      'Clean API integration with payment providers, banks and core systems.',
      'AI added where it measurably reduces manual work, with human approval on financial decisions.',
    ],
    stack: ['Payment Gateway APIs', ...paymentRails, 'REST APIs', 'PostgreSQL', 'Redis'],
    projects: ['paymentops-ai', 'amana-ai'],
    faqs: [
      { q: 'Which payment methods have you integrated?', a: `Including ${paymentRails.join(', ')}.` },
      { q: 'How can AI help payment operations?', a: 'By investigating failed or disputed transactions, matching records during reconciliation, flagging anomalies and summarising cases, so operations teams focus on decisions instead of data gathering.' },
      { q: 'Do you work with banks as well as FinTechs?', a: 'Yes, with banks, FinTechs and payment companies, from integration work to new digital products.' },
    ],
  },
]

export const getServicePage = (slug) => servicePages.find((s) => s.slug === slug)
