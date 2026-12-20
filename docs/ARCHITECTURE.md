# Chrona Architecture

## Tech Stack
- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Desktop**: Tauri (planned)

## Project Structure
```
chrona-ai/
├── app/              # Next.js App Router pages & API
├── components/       # React components
├── services/         # Business logic & database operations
├── lib/              # Supabase client, utilities
├── types/            # TypeScript type definitions
├── utils/            # Helper functions
├── constants/        # App constants
├── assets/           # Static assets (icons, images, fonts)
├── desktop/         # Desktop-specific code (Tauri)
└── docs/             # Documentation
```

## Data Flow
1. **Components** → UI rendering, user interaction
2. **API Routes** → HTTP request handling
3. **Services** → Business logic, database operations
4. **Supabase** → Data persistence

## Database Schema
- `memories` - User memories and activities
- `projects` - User projects
- `bookmarks` - Saved bookmarks
- `sessions` - Focus sessions
- `notifications` - User notifications

## Desktop Architecture
Chrona will separate the web application from the native desktop layer.

### Web Layer
- Dashboard
- Timeline
- Projects
- Search
- Calendar

### Native Layer
- App Tracking
- Browser Tracking
- System Tray
- Notifications
- Auto Updates
- Resume Workspace

The desktop layer communicates with the web layer through a shared service architecture.