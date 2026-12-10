# Vikram G — Portfolio

### Full-Stack Software Engineer

I build reliable, scalable web applications and backend systems with a focus on **clean architecture, real-time systems, AI-powered products, and developer-friendly experiences**.

Based in **Chennai, Tamil Nadu, India**, and open to full-stack software engineering opportunities in **Dubai / UAE**.

<p align="left">
  <a href="https://vikramg.vercel.app/">
    <img src="https://img.shields.io/badge/Portfolio-vikramg.vercel.app-111827?style=for-the-badge" alt="Portfolio" />
  </a>
  <a href="mailto:gvikram989@gmail.com">
    <img src="https://img.shields.io/badge/Email-gvikram989%40gmail.com-111827?style=for-the-badge" alt="Email" />
  </a>
  <a href="https://github.com/Vikram-Ganesan">
    <img src="https://img.shields.io/badge/GitHub-Vikram--Ganesan-111827?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/vikramganesan/">
    <img src="https://img.shields.io/badge/LinkedIn-Vikram%20Ganesan-111827?style=for-the-badge&logo=linkedin" alt="LinkedIn" />
  </a>
</p>

---

## About Me

I am a full-stack software engineer interested in building products at the intersection of **backend engineering, modern frontend development, cloud infrastructure, AI, and real-time communication**.

I enjoy taking a product from an idea to a production-ready system—designing APIs, building user interfaces, working with databases, integrating third-party services, and continuously improving reliability and performance.

### What I Work With

- Full-stack web application development
- REST API design and backend engineering
- Real-time applications with WebSockets and Server-Sent Events (SSE)
- AI/LLM-powered applications and AI-agent workflows
- Payment integrations and secure transaction flows
- Salesforce integrations and ticket-management systems
- Cloud deployment, CI/CD, and infrastructure
- Database design and optimization
- Authentication, authorization, security, and governance
- Developer-focused tools and workflows

---

## Tech Stack

### Languages

`Go` · `Java` · `JavaScript` · `TypeScript` · `SQL`

### Frontend

`React` · `TypeScript` · `HTML` · `CSS` · `Material UI`

### Backend

`Go` · `Node.js` · `Java` · `REST APIs` · `WebSockets` · `SSE`

### Databases

`PostgreSQL` · `SQL Server`

### Cloud and DevOps

`Docker` · `AWS` · `Azure` · `CI/CD`

### AI

`LLM Applications` · `AI Agents` · `AI Workflows`

### Integrations

`Salesforce` · `Stripe`

---

## Selected Projects

### AI-Agent Workflow Platform

An AI-focused platform designed around agent-driven workflows, automation, and integration with backend services.

**Focus areas:** AI agents, LLM applications, workflow orchestration, APIs, and scalable backend services.

---

### Salesforce Ticket Management

A ticket-management solution that connects application workflows with Salesforce and supports reliable synchronization of operational data.

**Focus areas:** Salesforce integration, REST APIs, ticket workflows, backend services, and data synchronization.

---

### Security and Governance Platform

A platform focused on application security, governance, and controlled access to systems and sensitive data.

**Focus areas:** security, governance, backend architecture, APIs, scalable services, and access control.

---

### Gaming and Live Communication

A real-time application built around interactive gaming and live communication experiences.

**Focus areas:** WebSockets, real-time events, live communication, backend systems, and frontend interaction.

---

### Payment Integration

Secure payment functionality integrated into a modern web application.

**Focus areas:** Stripe, secure payment workflows, API integration, transaction handling, and backend services.

---

## Engineering Interests

```text
AI and LLM Applications
        ↓
Backend Architecture
        ↓
Real-Time Systems
        ↓
Cloud and Distributed Services
        ↓
Modern Full-Stack Applications
```

I am especially interested in systems where **performance, reliability, real-time communication, and intelligent automation** come together.

---

## Experience

### ZEB

Software Engineering

### Avasoft

Software Engineering

### Focus Edumatics Private Limited

Mentor

> Detailed experience, responsibilities, and project contributions are available on my portfolio and LinkedIn profile.

---

## Education

Details are available on my portfolio.

---

## Run Locally

### Prerequisites

- Node.js, preferably the current LTS release
- npm

### Installation

```bash
git clone https://github.com/Vikram-Ganesan/vikram-portfolio.git
cd vikram-portfolio
npm install
```

### Start the development server

```bash
npm run dev
```

The Vite development server is configured to run at:

```text
http://localhost:3000
```

### Configure contact email

The contact form sends through EmailJS without opening the visitor's email app.

1. Create an EmailJS account and connect the email service that should receive portfolio enquiries.
2. Create a main notification template addressed to your inbox. Set **Reply To** to `{{reply_to}}` and use this subject and body:

**Subject:** `New portfolio inquiry from {{name}}`

```text
New message received through your portfolio.

Name: {{name}}
Email: {{email}}
Subject: {{title}}

Message:
{{message}}
```

3. In the main template's **Auto-Reply** tab, link the visitor auto-reply template. Set that linked template's **To Email** to `{{email}}` and include the confirmation copy in its body.
4. Copy `.env.example` to `.env.local` and set the service ID, the main notification template ID, and the public key.
5. Restart the development server. In production, add the same `VITE_EMAILJS_*` values to the hosting provider's environment settings and redeploy.

The EmailJS public key is designed for browser use. Never put a private key or secret in a `VITE_` variable. Restrict allowed origins in EmailJS and enable its available abuse protection before publishing.

### Production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Formatting and validation

```bash
npm run format
npm run format:check
npm run lint
npm run build
npm run validate
```

The Husky pre-commit hook runs `npm run validate` and blocks a commit if formatting, lint, TypeScript, or production build checks fail. TypeScript/ESLint imports must preserve filename casing; component files use PascalCase, TypeScript utility files and source folders use kebab-case, and the Vite entry point remains `main.tsx`.

---

## Project Structure

```text
vikram-portfolio/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── portfolio.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── experience/
│   │   │   └── profile/
│   │   └── resume/
│   ├── api-client/
│   │   └── email-client.ts
│   ├── components/
│   │   ├── application/
│   │   ├── layout/nav-bar/
│   │   └── reusable/
│   │       ├── base/
│   │       └── features/
│   ├── config/
│   ├── constants/
│   │   └── sections/
│   ├── features/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── home/
│   │   ├── projects/
│   │   └── skills/
│   ├── hooks/
│   ├── lib/
│   ├── screens/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── docs/
├── index.html
├── package.json
├── eslint.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .gitignore
└── README.md
```

---

## Let’s Connect

I am interested in conversations around **full-stack engineering, backend systems, AI applications, real-time products, cloud-native services, and software engineering opportunities**.

- 🌐 **Portfolio:** [vikramg.vercel.app](https://vikramg.vercel.app/)
- 💻 **GitHub:** [github.com/Vikram-Ganesan](https://github.com/Vikram-Ganesan)
- 💼 **LinkedIn:** [linkedin.com/in/vikramganesan](https://www.linkedin.com/in/vikramganesan/)
- ✉️ **Email:** [gvikram989@gmail.com](mailto:gvikram989@gmail.com)

---

## Philosophy

> **Build it clean. Make it useful. Keep improving.**

---

<p align="center">
  <strong>Vikram G</strong><br />
  Full-Stack Software Engineer
</p>
