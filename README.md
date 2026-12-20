<div align="center">

# Chrona AI

**Your computer remembers. You focus.**

A privacy-conscious personal memory and digital activity intelligence assistant for desktop.

`v0.1.0-alpha` · Early development · Windows MVP target

</div>

---

Chrona AI helps you reconstruct your work, retrieve resources you have already seen, understand ongoing projects, and resume tasks with less context switching. It captures a clearly disclosed, user-controlled record of selected activity, turns it into searchable memories, and lets you ask questions grounded in your own history.

> This repository is an early-stage prototype. Some capabilities are implemented, others are planned. See [Project Status](#project-status) for an honest breakdown.

---

## Table of Contents

- [The Problem](#the-problem)
- [Core Experience](#core-experience)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Surface](#api-surface)
- [Data Model](#data-model)
- [Roadmap](#roadmap)
- [Privacy & Trust Principles](#privacy--trust-principles)
- [Project Status](#project-status)
- [Documentation](#documentation)

---

## The Problem

Work is fragmented across browsers, documents, development tools, creative apps and AI services. People reopen tabs, search folders, reconstruct decisions, and try to remember what they were doing.

Chrona exists to close that gap: a private, user-controlled memory layer for your computer.

Initial user segments under consideration:

| Segment | Pain | Potential first value |
| --- | --- | --- |
| Students / self-learners | Lose track of courses, research and notes | Recall recent learning and return to a study task |
| Developers | Switch between IDEs, terminals, docs and repos | Find previous project context and resume a coding session |
| Freelancers / creators | Work across client assets and research | Recall client activity and locate resources |
| Knowledge workers | Fragmented tasks and documents | Search work history and reconstruct context |

---

## Core Experience

The product is built around one complete value loop:

```
  Capture  ->  Timeline  ->  Search  ->  Grounded Recall  ->  Safe Resume
     |            |            |              |                    |
 permitted    grouped       keyword &      Ask Chrona with     review context,
 activity     sessions      semantic       source evidence     confirm, reopen
```

1. **Capture** a clearly disclosed, user-controlled record of selected activity.
2. **Timeline** shows activity chronologically, grouped into sessions.
3. **Search** makes past activity and resources retrievable.
4. **Ask Chrona** answers natural-language questions grounded in retrieved records, with provenance.
5. **Resume** summarizes a session and suggests how to continue - always with explicit user confirmation.

---

## Features

| Feature | Description | Priority |
| --- | --- | --- |
| Activity capture | Permitted app/session metadata and configured browser context | P0 |
| Activity timeline | Chronological view grouped into sessions | P0 |
| Memory search | Search app names, titles, URLs and notes | P0 |
| Workspaces / projects | Organize activity into user-defined contexts | P1 |
| Ask Chrona | Natural-language questions over indexed activity | P1 |
| Resume session | Show context and reopen selected links, files or apps | P1 |
| Daily / weekly recap | Summaries and unfinished threads | P1 |
| AI tools directory | Organize AI tools by workspace and use case | P2 |
| Calendar / task integrations | Connect schedules and tasks | P2 |
| Team / enterprise | Shared context and administration | Later |

---

## Architecture

Chrona separates the web experience from the native desktop layer. The web application never depends directly on native code; both communicate through dedicated services.

```
+---------------------------------------------------------------+
|                        Chrona AI                              |
+---------------------------+-----------------------------------+
|      Web Experience       |          Native Desktop           |
|  (Next.js + React)        |       (shell: Tauri planned)       |
|                           |                                   |
|  Dashboard                |  App / browser tracking           |
|  Timeline / Calendar      |  System tray                      |
|  Search                   |  Native notifications             |
|  Projects / Bookmarks     |  Auto updates                     |
|  Ask Chrona (AI chat)      |  Resume workspace                 |
+-------------+-------------+------------------+----------------+
              |                                |
              v                                v
     +--------------------+          +---------------------------+
     |   Next.js API      |          |   Local capture layer     |
     |   Routes           |          |   (queue, offline safety)  |
     +---------+----------+          +-------------+-------------+
               |                                   |
               v                                   v
     +--------------------+          +---------------------------+
     |  Service Layer     |<-------->|   Sync / retry / idempotent|
     +---------+----------+          +---------------------------+
               |
      +--------+---------+
      |                  |
      v                  v
+-----------+    +----------------------+
| Supabase  |    |  Ollama (local AI)   |
| Postgres  |    |  chat + embeddings   |
| + Auth    |    +----------------------+
+-----------+
```

**Architecture rule:** keep capture, storage, indexing, retrieval, AI reasoning and presentation separated behind documented interfaces, with an explicit, versioned activity-event schema.

---

## Tech Stack

| Layer | Current / provisional choice |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Backend | Next.js API routes |
| Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth with session middleware |
| AI inference | Ollama (local; chat + embeddings) |
| Embeddings | `nomic-embed-text` via Ollama |
| Chat model | Configurable Ollama model (default `gemma3:27b-cloud`) |
| Browser capture | Chrome extension (Manifest V3) |
| Desktop shell | Tauri (evaluated; decision pending) |
| Search baseline | Postgres full-text; semantic search over stored vectors |

Technology decisions are provisional until validated by the repository audit and technical spikes.

---

## Repository Structure

```
chrona-ai/
├── app/                    # Next.js App Router
│   ├── api/                # API routes (track, chat, search, summary, memories, ...)
│   ├── dashboard/          # Main dashboard
│   ├── bookmarks/          # Saved resources
│   ├── projects/           # Project workspace
│   ├── login/ signup/      # Authentication pages
│   └── page.tsx            # Landing page
├── components/             # UI: Timeline, Calendar, ChronaChat, FocusMode,
│                           #     DailySummary, WeeklySummary, MemorySearch,
│                           #     AppDock, Notifications, ResumeProject, ...
├── lib/
│   ├── ai/                 # ollama, embeddings, search, chat, memory, summarizer
│   ├── supabase/           # browser / server / middleware clients
│   └── memory.ts           # Memory creation and semantic search
├── services/               # Service layer (activity, tracking, project, session, ...)
├── desktop/                # Native layer: tray, notifications, startup, updates, trackers
├── extension/              # Chrome MV3 activity tracker
├── types/                  # TypeScript domain types
├── utils/ constants/       # Helpers and app constants
├── docs/                   # Architecture, roadmap, changelog, build journal, TODO
└── middleware.ts           # Supabase session refresh
```

---

## Getting Started

### Prerequisites

- Node.js (LTS) and npm
- A Supabase project (PostgreSQL + Auth)
- Optional: [Ollama](https://ollama.com) running locally for AI features
  - Pull an embedding model, e.g. `ollama pull nomic-embed-text`
  - Pull or configure a chat model of your choice

### Installation

```bash
npm install
```

### Configure environment

Create `.env.local` in the project root and set the variables listed in [Environment Variables](#environment-variables). Values are never committed.

### Development server

```bash
npm run dev
```

Open `http://localhost:3000`.

### Available scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |

> No automated test suite exists yet. Adding unit and end-to-end tests is a tracked priority.

### Browser extension (optional)

1. Open `chrome://extensions` in Chrome.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select the `extension/` folder.
4. Run the app at `http://localhost:3000` so the extension can post activity to `/api/track`.

---

## Environment Variables

Declared below by name only. Never commit real values.

| Variable | Used by | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `lib/env.ts`, Supabase clients | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `lib/env.ts`, Supabase clients | Supabase anonymous key |

Ollama is expected at `http://localhost:11434`.

---

## API Surface

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/track` | POST | Ingest browser/activity events, categorize, save memory |
| `/api/chat` | POST | Ask Chrona; retrieves memories and generates a grounded reply |
| `/api/search` | POST | Keyword search across activities, projects, bookmarks |
| `/api/summary` | GET | Daily summary: time, categories, top project, score |
| `/api/focus` | GET | Distraction count and time |
| `/api/memories` | GET, POST | List or create memory items |
| `/api/memories/[id]/related` | GET | Related memories |
| `/api/memory-feed` | GET | Memory feed for the timeline |
| `/api/projects` | GET, POST | Project management |
| `/api/projects/[id]/resume` | GET | Build a resume brief for a project |
| `/api/sessions/start` / `end` | POST | Focus session lifecycle |
| `/api/bookmark-suggestions` | GET | Suggested bookmarks |
| `/api/save-bookmark` | POST | Save a bookmark |
| `/api/context` | GET | Context card data |
| `/api/dock` | GET | Application dock data |
| `/api/notifications` | GET | User notifications |
| `/api/timeline` | GET | Timeline events |
| `/api/test-embedding` / `/api/test-search` | GET | AI diagnostics (development) |

---

## Data Model

Current Supabase tables used by the application (high level):

| Table | Purpose |
| --- | --- |
| `activities` | Tracked activity events (source, title, URL, duration, category, project) |
| `memories` | Derived memory items with embeddings, importance and provenance |
| `projects` | User projects |
| `bookmarks` | Saved resources |
| `sessions` | Focus sessions |
| `notifications` | User notifications |

The proposed target model adds `devices`, `workspaces`, `activity_events`, `app_identities`, `resources`, `memory_items` and `capture_policies`, with ownership enforced by row-level security. Schema changes should be versioned and deployed through reviewed migrations (a current gap).

---

## Roadmap

| Phase | Focus | Exit criteria |
| --- | --- | --- |
| 0 | Repository audit, requirements, architecture decisions, Git baseline | Reproducible setup, known build state, backlog |
| 1 | Windows capture, permission and exclusion controls, persistence, timeline | Capture survives restart; pause/exclusions tested |
| 2 | Memory storage, indexing, search and Ask Chrona foundation | Source-linked retrieval with evaluation results |
| 3 | Project grouping, session summaries and safe resume | Review context and explicitly resume a session |
| 4 | UX, onboarding, packaging, security and performance | Install/update/uninstall tested; release candidate |
| 5 | Private beta and validation (up to 100 users) | Activation, retention and trust metrics |

Longer-term: Tauri desktop shell, native tracking, browser integration, system tray, installer and distribution, mobile apps, developer API and plugin system.

---

## Privacy & Trust Principles

- **Privacy by design** - explicit consent, visible capture state, pause, app/domain exclusions, retention controls, export and deletion.
- **No covert monitoring** - keystrokes, passwords and clipboard contents are not captured by default.
- **Local-first where practical** - any cloud or AI-provider transfer is disclosed and controllable.
- **Grounded AI** - answers show the activity or resource evidence behind them and communicate uncertainty.
- **Confirmation before action** - high-impact actions (reopening apps/files/URLs) always require user confirmation.
- **Focus over feature count** - reliability and retrieval quality come before breadth.

---

## Project Status

| Area | Status |
| --- | --- |
| Next.js web app, dashboard, timeline, calendar | Implemented (alpha) |
| Supabase auth and session middleware | Implemented (alpha) |
| Memory engine with Ollama embeddings and semantic search | Implemented (alpha) |
| Ask Chrona chat with memory context | Implemented (alpha) |
| Browser activity capture (extension) | Implemented (prototype) |
| Projects, bookmarks, sessions, notifications | Implemented (basic) |
| Daily/weekly summaries and productivity score | Implemented |
| Desktop shell, native tracking, tray, updater | Planned (stubs in `desktop/`) |
| Resume workspace | In progress |
| Automated tests, RLS audit, migration files | Not started / tracked in `docs/TODO.md` |

---

## Documentation

| File | Contents |
| --- | --- |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Stack, structure, data flow, desktop split |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Milestone roadmap |
| [`docs/BUILD_JOURNAL.md`](docs/BUILD_JOURNAL.md) | Setup and architecture notes |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) | Release history |
| [`docs/TODO.md`](docs/TODO.md) | Prioritized work backlog |
| [`desktop/README.md`](desktop/README.md) | Native desktop layer notes |

---

<div align="center">

**Chrona AI** - a personal intelligence layer for your computer.

Built with Next.js, Supabase and local AI.

</div>
