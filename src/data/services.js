// AI service catalogue. `icon` is a key from src/components/icons/registry.js.
// `section` decides which homepage section the category is shown in.

export const aiServices = [
  {
    id: 'applied-ai',
    section: 'ai',
    icon: 'brain',
    title: 'Applied AI & Machine Learning',
    summary:
      'Custom models and AI-powered applications engineered around a measurable business problem, not a demo.',
    items: [
      'Custom AI Solution Development',
      'Machine Learning Model Development',
      'Deep Learning Applications',
      'Predictive Analytics',
      'Intelligent Automation',
      'AI-Powered Business Applications',
      'Computer Vision Solutions',
      'Natural Language Processing (NLP)',
      'AI Model Integration and Deployment',
      'AI-Powered Data Analytics',
    ],
  },
  {
    id: 'consulting',
    section: 'ai',
    icon: 'compass',
    title: 'AI Consulting & Digital Transformation',
    summary:
      'Clear-eyed strategy, architecture and proofs of concept that de-risk AI investment before it scales.',
    items: [
      'AI Strategy and Roadmap',
      'Enterprise AI Architecture',
      'AI Readiness Assessment',
      'AI Proof of Concept (PoC)',
      'AI Integration Consulting',
      'AI Process Automation',
      'AI Governance and Security Architecture',
      'Responsible AI Implementation',
    ],
  },
  {
    id: 'agentic',
    section: 'agentic',
    icon: 'bot',
    title: 'Agentic AI & AI Agents',
    summary:
      'Autonomous agents that reason, call tools and act inside your enterprise systems — with guardrails, audit trails and humans in the loop.',
    items: [
      'Autonomous AI Agent Development',
      'Multi-Agent Systems',
      'Enterprise AI Agents',
      'AI Workflow Automation',
      'Tool-Calling Agents',
      'AI Orchestration Systems',
      'Autonomous Business Process Automation',
      'Conversational AI Agents',
      'Customer Support AI Agents',
      'Financial Operations AI Agents',
      'AI Agents with API and Enterprise System Integrations',
    ],
  },
  {
    id: 'genai',
    section: 'genai',
    icon: 'sparkles',
    title: 'Generative AI & LLM Engineering',
    summary:
      'Production LLM applications — from model selection and fine-tuning to evaluation, optimisation and private hosting.',
    items: [
      'Custom LLM Applications',
      'Generative AI Solutions',
      'LLM Application Development',
      'Open-Source LLM Integration',
      'Model Fine-Tuning and Customization',
      'Local LLM Deployment',
      'Private LLM Infrastructure',
      'LLM Optimization and Evaluation',
      'Enterprise Generative AI Integration',
    ],
  },
  {
    id: 'rag',
    section: 'genai',
    icon: 'search',
    title: 'RAG & Knowledge Intelligence',
    summary:
      'Retrieval-augmented systems that ground answers in your own documents, with citations your teams can verify.',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Enterprise Knowledge Assistants',
      'Document Intelligence Systems',
      'AI-Powered Document Processing',
      'Vector Database Integration',
      'Semantic Search Applications',
      'Hybrid Search Systems',
      'Knowledge Graph Integration',
      'Private Enterprise Knowledge Bases',
      'Multi-Document Question Answering',
    ],
  },
  {
    id: 'sovereign-ai',
    section: 'sovereign',
    icon: 'shield',
    title: 'Sovereign AI',
    summary:
      'AI that runs where your data must stay — self-hosted models, private infrastructure and air-gapped deployments.',
    items: [
      'Sovereign AI Architecture',
      'Private AI Infrastructure',
      'Self-Hosted LLM Solutions',
      'On-Premises AI Deployment',
      'Air-Gapped AI Environments',
      'Data Sovereignty Solutions',
      'Private AI Model Hosting',
      'Secure Enterprise AI Systems',
      'Sovereign AI Strategy and Consulting',
      'Open-Source AI Infrastructure',
    ],
  },
]

export const servicesBySection = (section) => aiServices.filter((s) => s.section === section)

// Options for the contact form "Service Required" field.
export const serviceOptions = [
  'AI Development',
  'AI Agents',
  'RAG Applications',
  'Sovereign AI',
  'Cloud Migration',
  'Cloud Consulting',
  'FinTech Solutions',
  'Other',
]
