# Mohammed Zaki — Portfolio Website

A modern, production-ready personal portfolio built with **React**, **TypeScript**, **Tailwind CSS** and **Supabase**.

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 + TypeScript               |
| Styling    | Tailwind CSS v3                     |
| Build tool | Vite 5                              |
| Database   | Supabase (PostgreSQL)               |
| Deployment | Vercel                              |
| Icons      | Lucide React                        |

## Features

- **8 sections** — Hero, About, Skills, Projects, Learning Journey, Contact, Navbar, Footer
- **Contact form** with real-time field validation, Supabase persistence and loading/success/error states
- **Dark theme** — deep navy background with blue/cyan accent palette
- **Fully responsive** — mobile (320 px) → tablet → desktop
- **Accessible** — ARIA labels, roles, focus-visible rings, reduced-motion support
- **SEO ready** — full meta tags, Open Graph, Twitter Card, canonical URL
- **Performance** — lazy image loading, shimmer placeholders, code splitting, preconnect hints

## Project Structure

```
src/
├── components/        # React UI components (one per section)
├── database/
│   └── schema.ts      # Supabase Database<T> type + table/column constants
├── lib/
│   └── supabase.ts    # Typed Supabase client (single instance)
├── services/
│   ├── logger.ts          # Structured logger (dev: verbose, prod: warn/error only)
│   ├── messageService.ts  # All DB operations for the messages table
│   └── validationService.ts # Pure validation functions (no React)
├── types/
│   └── index.ts       # Shared domain types and form state types
├── App.tsx
├── main.tsx
└── index.css
```

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/MohammedZaki/portfolio.git
cd portfolio
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Open `.env` and fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up the database

Run the following SQL in your Supabase SQL Editor:

```sql
CREATE TABLE IF NOT EXISTS messages (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text        NOT NULL,
  email       text        NOT NULL,
  message     text        NOT NULL,
  created_at  timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a contact message
CREATE POLICY "insert_messages" ON messages
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Only authenticated users (admin) can read messages
CREATE POLICY "select_messages" ON messages
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "delete_messages" ON messages
  FOR DELETE TO authenticated USING (true);

CREATE POLICY "update_messages" ON messages
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
```

### 4. Run locally

```bash
npm run dev
```

### 5. Type-check

```bash
npm run typecheck
```

### 6. Build for production

```bash
npm run build
```

## Deployment (Vercel)

1. Push to GitHub.
2. Import the repo in [vercel.com](https://vercel.com).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — `vercel.json` is already configured.

## License

MIT © 2026 Mohammed Zaki
