<div align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="BuilderPath logo" />

  <h1>BuilderPath</h1>

  <p><strong>Learn to code by building complete, real-world projects.</strong></p>

  <p>
    <a href="https://learn-mern-seven.vercel.app"><strong>Live demo »</strong></a>
  </p>

  <p>
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" />
    <img alt="TanStack Start" src="https://img.shields.io/badge/TanStack-Start-ff4154" />
    <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white" />
    <img alt="Supabase" src="https://img.shields.io/badge/Supabase-Postgres_%2B_Auth-3ecf8e?logo=supabase&logoColor=white" />
    <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white" />
  </p>
</div>

<br />

<img src="public/og-image.png" alt="BuilderPath — Learn to code by building real-world projects" width="100%" />

## About

BuilderPath is an interactive learning platform that walks developers through building
production-ready full-stack apps **file by file**, in their own editor. Each course is one
complete project, every chapter shows the exact commands and code with a plain-English
explanation, and chapters unlock in order so no foundational step gets skipped.

## Features

- **Project-based courses** – complete apps instead of toy examples, split into short chapters.
- **Progress tracking** – completed chapters are saved per user and the next one unlocks automatically.
- **Personal dashboard** – per-course progress bars and a one-click "continue where you left off".
- **Authentication** – email/password and Google sign-in, with safe post-login redirects.
- **Secure data access** – Postgres Row-Level Security so each learner can only read and write their own progress.
- **Light and dark themes** – follows the system setting and remembers the user's choice.
- **AI-assistant integration (MCP)** – an OAuth-protected [Model Context Protocol](https://modelcontextprotocol.io)
  server at `/mcp` lets assistants such as Claude list courses, read chapters and mark progress on a learner's behalf.
- **Server-side rendering** – fast first paint and SEO-friendly pages with per-route metadata.

## Courses

| Course | Level | Length | Stack |
| --- | --- | --- | --- |
| Production-Ready MERN Authentication | Beginner | 12 chapters · ~9 h | MongoDB, Express, React, Node.js, JWT, bcrypt, Tailwind CSS |
| MERN Real-Time Chat with Socket.IO | Intermediate | 12 chapters · ~10 h | MongoDB, Express, React, Node.js, Socket.IO, JWT |
| Production-Ready AI Chatbot (MERN + AI API) | Intermediate | 11 chapters · ~9 h | MongoDB, Express, React, Node.js, AI SDK, Server-Sent Events |

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) (React 19, file-based routing, SSR) |
| Language | TypeScript |
| Styling | Tailwind CSS 4, Radix UI primitives, lucide-react icons |
| Data fetching | TanStack Query |
| Backend | Supabase – Postgres, Auth, Row-Level Security |
| Validation | Zod |
| Build and deploy | Vite, Nitro, Vercel |

## Getting started

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/AbdullahGujjarr/learn-mern.git
cd learn-mern
npm install
npm run dev
```

The app runs at <http://localhost:8080>.

### Environment variables

The app reads its Supabase connection from `.env`:

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (browser-safe) key |
| `VITE_SUPABASE_PROJECT_ID` | Supabase project ref |

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format the code with Prettier |

## Project structure

```text
src/
├── components/        # Site header, chapter renderer and UI primitives
├── integrations/      # Supabase clients and auth helpers
├── lib/
│   ├── courses.ts     # Course and chapter content
│   ├── progress.ts    # Progress queries and mutations (TanStack Query)
│   ├── auth-context.tsx
│   └── mcp/           # MCP server and tools for AI assistants
├── routes/            # File-based routes (pages and API endpoints)
└── styles.css         # Design tokens and Tailwind setup
supabase/
└── migrations/        # Database schema and Row-Level Security policies
```

## Author

**Abdullah** – [@AbdullahGujjarr](https://github.com/AbdullahGujjarr)
