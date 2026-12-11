export type FaqGroup = { title: string; items: { question: string; answer: string }[] };

export const faqGroups: FaqGroup[] = [
  {
    title: 'Starting a project',
    items: [
      {
        question: 'What does Pomvix help businesses build?',
        answer:
          'Pomvix builds custom web applications, SaaS products, MVPs, AI-enabled workflows, and backend systems for teams with a clear product or operational need.',
      },
      {
        question: 'Which markets do you work with?',
        answer:
          'Pomvix works remotely with businesses, founders, and product teams in the United States and Western Europe. Invoicing is in USD or EUR.',
      },
      {
        question: 'Do you work with agencies?',
        answer:
          'Yes. Pomvix can work as a white-label development partner for digital, SEO, and design agencies. The agency keeps the client relationship, and responsibilities are agreed before each project. See the For Agencies page for details.',
      },
      {
        question: 'What should we include in an initial inquiry?',
        answer:
          'Share the business goal, users, current situation, desired timing, and any existing product or technical context. A rough description is enough to start. We reply within one business day.',
      },
      {
        question: 'Do you sign confidentiality agreements?',
        answer:
          'Confidentiality arrangements, including an NDA, can be discussed and agreed before a project starts.',
      },
    ],
  },
  {
    title: 'Development and delivery',
    items: [
      {
        question: 'What happens during discovery?',
        answer:
          'We clarify users, workflows, constraints, risks, success criteria, and a sensible first scope before implementation begins.',
      },
      {
        question: 'Do you provide UX and UI design?',
        answer:
          'We shape information architecture, flows, and interface decisions as part of product delivery and can work with an existing design team.',
      },
      {
        question: 'How do you communicate progress?',
        answer:
          'We use agreed reviews, written decisions, demos, and direct communication so you can make informed trade-offs throughout delivery.',
      },
      {
        question: 'How do you test software?',
        answer:
          'We test important workflows with realistic data, include appropriate automated coverage, and review accessibility, responsive behavior, integrations, and failure states.',
      },
      {
        question: 'Can you take over an existing codebase?',
        answer:
          'Yes. We begin with a focused review of architecture, workflows, delivery risks, and documentation before recommending changes.',
      },
      {
        question: 'Do you provide documentation?',
        answer:
          'Yes. We document important decisions, setup, interfaces, operational behavior, and handoff information appropriate to the product.',
      },
    ],
  },
  {
    title: 'Pricing and planning',
    items: [
      {
        question: 'How is software development priced?',
        answer:
          'Pricing is agreed individually for each project. It depends on scope clarity, technical risk, and integrations. We discuss those factors before proposing anything.',
      },
      {
        question: 'How long does a typical project take?',
        answer:
          'There is no standard duration. A delivery plan is agreed once the scope is defined, because timing depends on workflow complexity, integrations, validation, and risk.',
      },
      {
        question: 'Can the scope change during development?',
        answer:
          'Yes. We make scope, impact, and trade-offs visible so changes can be prioritized without hiding their effect on timing or effort.',
      },
    ],
  },
  {
    title: 'Communication and support',
    items: [
      {
        question: 'How involved does our team need to be?',
        answer:
          'Your domain context and feedback are important. Progress reviews follow a schedule agreed for each project, so decisions happen quickly without unnecessary meetings.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'Any work after launch, such as fixes, iterations, or performance work, is discussed and agreed for each project.',
      },
      {
        question: 'Can you work with our stakeholders?',
        answer:
          'Yes. We can communicate technical decisions in clear business terms and include the people responsible for product, operations, and technology.',
      },
      {
        question: 'How do you handle risks?',
        answer:
          'We identify assumptions early, test the riskiest paths first, and keep decisions and unresolved issues visible.',
      },
      {
        question: 'Who owns the code and product work?',
        answer:
          'Ownership and handoff terms are agreed for each project before work starts. We aim to leave you with understandable, maintainable work.',
      },
    ],
  },
  {
    title: 'Technology',
    items: [
      {
        question: 'Which frontend technologies do you use?',
        answer: 'We use React, Next.js, and TypeScript for web interfaces and applications.',
      },
      {
        question: 'Which backend technologies do you use?',
        answer:
          'We build backends in Python with FastAPI or Django, with PostgreSQL, Redis, and Celery, delivered with Docker and CI/CD.',
      },
      {
        question: 'Do you build cloud applications?',
        answer:
          'Yes. We deploy containerized applications with Docker, on AWS or on self-hosted servers managed with Coolify, keeping operational responsibilities explicit.',
      },
      {
        question: 'Do you use microservices by default?',
        answer:
          'No. We choose a modular architecture first and introduce independent services only when scaling, ownership, or operational needs justify them.',
      },
      {
        question: 'Can you integrate third-party APIs?',
        answer:
          'Yes. We can connect approved APIs, data sources, identity systems, and operational tools with explicit validation and error handling.',
      },
    ],
  },
  {
    title: 'AI and SaaS',
    items: [
      {
        question: 'Can Pomvix build an AI agent?',
        answer:
          'Yes. We build bounded agents with defined tools, permissions, review points, fallbacks, and evaluation criteria.',
      },
      {
        question: 'Can you add AI to an existing SaaS product?',
        answer:
          'Yes. We can integrate model-powered features into an existing workflow while considering data access, UX, quality, latency, and cost.',
      },
      {
        question: 'Can you build a multi-tenant SaaS platform?',
        answer:
          'Yes. We design organization, user, permission, data ownership, and administration boundaries around the product model.',
      },
      {
        question: 'Do you build SaaS MVPs?',
        answer:
          'Yes. We focus the first release on a complete customer workflow and the evidence needed for the next product decision.',
      },
      {
        question: 'How do you protect private AI data?',
        answer:
          'We design approved data flows, access controls, and retrieval boundaries around your security requirements. Where data should not leave your infrastructure, open models can run on your own servers with Ollama.',
      },
      {
        question: 'Can you modernize an AI or SaaS prototype?',
        answer:
          'Yes. We can assess the current product and turn the strongest workflow into a more reliable, maintainable feature.',
      },
    ],
  },
];
