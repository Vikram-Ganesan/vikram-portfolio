import type { PortfolioProject } from '../../types/project-types';

export const projectsHeading = {
  eyebrow: 'SELECTED WORK',
  title: 'Engineering work across full-stack applications.',
  description:
    'Detailed case studies covering AI-agent interfaces, enterprise SaaS, real-time applications, and payment workflows.',
} as const;

export const projectDetailsCopy = {
  architecture: 'Architecture flow',
  contribution: 'What I worked on',
  technologies: 'Tools and technologies',
} as const;

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    category: 'AI Agent Workflows & Frontend Architecture',
    title: 'Configurable AI-Agent Experiences',
    description:
      'Frontend architecture and workflow interfaces for interacting with multiple AI agents through a BFF, AG-UI, and LLM-UI.',
    overview:
      'Built React and TypeScript experiences for configurable AI-agent workflows. The frontend communicated through a Node.js Backend-for-Frontend rather than directly implementing agent-routing responsibilities.',
    architecture: [
      'React and TypeScript frontend',
      'Node.js Fastify BFF',
      'Routing to five separate AI agents',
      'Redis-supported streaming data handling',
      'BFF response shaping and frontend consumption',
      'AG-UI workflows and LLM-UI dynamic rendering',
    ],
    details: [
      'Introduced and implemented the BFF approach and AG-UI framework in the project and helped establish these approaches within the organization.',
      'Implemented Node.js BFF routing logic for five separate agents and shaped incoming data into frontend-consumable responses.',
      'Worked with Redis for streaming-related data handling. AI-generated data chunks were processed by the BFF before progressive frontend rendering.',
      'Integrated human-in-the-loop patterns for reviewing AI-generated actions, providing inputs, interrupting workflows, and taking control of ongoing workflows.',
      'Used LLM-UI concepts to translate structured and Markdown-based responses into dynamic React components.',
      'Worked across database-backed workflow data, change-detection behavior, frontend rendering, and application integration.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Fastify',
      'Redis',
      'AG-UI',
      'LLM-UI',
      'BFF',
      'PostgreSQL',
      'AWS',
      'GitLab',
    ],
    technologyGroups: [
      { label: 'Frontend', technologies: ['React', 'TypeScript', 'AG-UI', 'LLM-UI'] },
      { label: 'Application and backend', technologies: ['Node.js', 'Fastify', 'BFF'] },
      { label: 'Infrastructure and data', technologies: ['Redis', 'PostgreSQL', 'AWS', 'GitLab'] },
    ],
  },
  {
    category: 'Security, Governance & Enterprise SaaS',
    title: 'Security & Governance SaaS Platform',
    description:
      'Enterprise application workflows for access governance, audit logs, compliance modules, risk information, and SaaS operations.',
    overview:
      'Contributed across React frontend development, Node.js backend services, PostgreSQL database operations, payment functionality, and Microsoft API integrations.',
    details: [
      'Developed frontend features using React and TypeScript and backend application functionality using Node.js.',
      'Worked on access governance workflows, including user access visibility and access revocation scenarios.',
      'Integrated Microsoft APIs to retrieve user, access, and risk-related information.',
      'Contributed to audit-log functionality, compliance-related modules, risk workflows, and governance data presentation.',
      'Implemented and maintained SaaS billing and Stripe payment functionality.',
      'Worked with PostgreSQL data models, database operations, application workflows, LMS-related functionality, Azure environments, repository workflows, triggers, and Grafana monitoring.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Stripe',
      'Microsoft APIs',
      'Azure',
      'Grafana',
      'REST APIs',
    ],
  },
  {
    category: 'Real-Time Communication & Interactive Applications',
    title: 'Gaming Platform — Chat and Live Streaming',
    description:
      'Real-time chat, live video communication, and streaming workflows for an interactive gaming application.',
    overview:
      'Contributed to frontend and backend application functionality involving live communication and payment workflows.',
    details: [
      'Worked with React and Go across the application.',
      'Implemented real-time communication functionality using WebSockets.',
      'Used LiveKit for live video communication and streaming workflows.',
      'Worked with OBS-based streaming integration.',
      'Integrated subscription and payment functionality and handled Stripe webhook workflows for payment events.',
    ],
    technologies: [
      'React',
      'Go',
      'WebSockets',
      'LiveKit',
      'OBS',
      'SSE',
      'Redis',
      'Stripe',
      'Webhooks',
      'AWS',
    ],
  },
  {
    category: 'Real-Time Communication & Interactive Applications',
    title: 'Medical-Domain AI Chatbot',
    description:
      'A chatbot application with streamed backend responses, PostgreSQL-backed CRUD operations, and subscription billing.',
    overview:
      'The AI agent and AWS Bedrock integration were handled by a separate team. My work covered the React frontend, Node.js CRUD functionality, streaming-response presentation, database interactions, and payment workflows.',
    details: [
      'Developed the complete chatbot frontend using React.',
      'Implemented backend CRUD functionality using Node.js and application data management using PostgreSQL.',
      'Integrated frontend components with backend services and progressively displayed streamed backend response content.',
      'Worked on subscription-related payment functionality and Stripe webhook application workflows.',
      'Collaborated with the separate AI team through backend API integration.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Stripe',
      'Webhooks',
      'REST APIs',
      'AWS',
    ],
  },
  {
    category: 'Payment Integrations & Subscription Management',
    title: 'Security SaaS — Annual Billing',
    description:
      'Stripe integration for one-time payments and annual renewal billing in a SaaS security and governance platform.',
    overview:
      'Implemented and maintained payment workflows using React, Node.js, Stripe, PostgreSQL, and webhook-related application logic.',
    details: [
      'Worked on Stripe customer creation and existing-customer payment workflows.',
      'Implemented frontend billing workflows with React and supporting functionality with Node.js.',
      'Worked on annual renewal and scheduled billing application logic.',
      'Implemented backend database operations for payment lifecycle changes, payment bug fixes, and billing enhancements.',
    ],
    technologies: ['React', 'Node.js', 'Stripe', 'PostgreSQL', 'Webhooks', 'REST APIs'],
  },
  {
    category: 'Payment Integrations & Subscription Management',
    title: 'Gaming Platform — Recurring Subscription',
    description:
      'Go and React implementation for subscription management, Stripe recurring billing, and database synchronization.',
    overview:
      'Contributed to subscription backend logic and frontend integration across a recurring billing workflow.',
    details: [
      'Implemented subscription-related backend functionality using Go.',
      'Integrated Stripe payment workflows and handled Stripe webhook payment events.',
      'Worked on subscription lifecycle and billing application logic.',
      'Integrated frontend subscription experiences with backend services and database synchronization.',
    ],
    technologies: ['React', 'Go', 'Stripe', 'Webhooks', 'PostgreSQL', 'REST APIs'],
  },
  {
    category: 'Payment Integrations & Subscription Management',
    title: 'Medical Chatbot — Subscription Billing',
    description:
      'Stripe subscription experiences and supporting Node.js backend CRUD operations for a medical-domain chatbot.',
    overview:
      'Connected React payment experiences with Node.js backend services, PostgreSQL data operations, and Stripe webhook workflows.',
    details: [
      'Implemented frontend payment and subscription experiences using React.',
      'Developed supporting backend functionality using Node.js.',
      'Integrated Stripe payment workflows and subscription-related webhook handling.',
      'Worked on backend CRUD and PostgreSQL data operations supporting application payment state.',
    ],
    technologies: ['React', 'Node.js', 'Stripe', 'Webhooks', 'PostgreSQL', 'REST APIs'],
  },
];
