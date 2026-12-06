export const projectsHeading = {
  eyebrow: 'SELECTED WORK',
  title: 'Problems worth solving.',
  description:
    "A few areas where I've worked across the stack, translating real product needs into useful software.",
} as const;

export const portfolioProjects = [
  {
    title: 'AI agent workflows',
    description:
      'Conversational interfaces and configurable business workflows, with clear points for people to review and guide AI actions.',
    details: [
      'Built React and TypeScript interfaces for configurable agent workflows, including a BFF layer and AG-UI integration.',
      'Integrated LLM-UI to render Markdown responses as dynamic interface components and support human review of agent actions.',
      'Connected chatbot experiences with Salesforce ticket-management workflows.',
    ],
    technologies: ['React', 'TypeScript', 'AI / LLM', 'Salesforce'],
  },
  {
    title: 'Security & governance',
    description:
      'Application features shaped around secure access, governance workflows, backend integrations, and cloud services.',
    details: [
      'Delivered full-stack application features, APIs, and integrations for a SaaS security and governance product.',
      'Designed workflows and data models, documenting system behavior with ERDs, sequence diagrams, and API flows.',
      'Deployed and supported Dockerized applications in Azure environments.',
    ],
    technologies: ['Go', 'Java', 'Azure', 'PostgreSQL'],
  },
  {
    title: 'Real-time communication',
    description:
      'Interactive gaming experiences combining live video, chat, and event-driven application behavior.',
    details: [
      'Implemented live video streaming and real-time chat features for a gaming application.',
      'Used WebSockets and LiveKit to support low-latency communication between users and the application.',
    ],
    technologies: ['WebSockets', 'Live video', 'Node.js'],
  },
  {
    title: 'Payment integrations',
    description:
      'Payment flows and webhook handling that connect secure transactions with application and backend workflows.',
    details: [
      'Built and maintained payment and subscription flows across application and backend services.',
      'Implemented Stripe subscription renewals and webhook handling for lifecycle events, including plan changes and cancellations.',
    ],
    technologies: ['Stripe', 'REST APIs', 'Webhooks'],
  },
];
