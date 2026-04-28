# Grestelina Hospital — Company Website

A full-stack company website for **Grestelina Hospital**, a private hospital based in Makassar, South Sulawesi. Built as part of the Purwadhika Full-Stack Web Development program.

---

## Features

- **Hero Section** — Full-screen banner with hospital branding and call-to-action
- **About Us** — Hospital overview, history, and culture
- **Services** — Key medical services with descriptions and patient testimonials
- **Our Team** — Dynamically fetched staff showcase via [randomuser.me](https://randomuser.me)
- **Blog** — Full CRUD article system (create, read) backed by Backendless
- **Article Detail** — Individual article pages with SEO-ready Open Graph metadata
- **Authentication** — Email/password login and registration via NextAuth v5 + Backendless
- **Protected Routes** — Middleware-guarded write page for authenticated users

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Auth | NextAuth v5 (credentials provider) |
| Server State | TanStack React Query v5 |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios |
| Backend / DB | [Backendless](https://backendless.com) (BaaS) |
| Icons | Lucide React |
| Notifications | Sonner |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Backendless](https://backendless.com) account with a configured app

### Installation

```bash
git clone <repo-url>
cd company-website
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=https://<your-backendless-app>.backendless.app
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
src/
├── app/
│   ├── (home)/             # Public home page and its sections
│   │   ├── components/     # Jumbotron, AboutUs, Products, TeamPage, BlogList, BlogCard
│   │   └── page.tsx
│   ├── articles/[objectId] # Dynamic article detail pages
│   ├── login/              # Login page and form
│   ├── register/           # Registration page and form
│   ├── write/              # Protected blog creation page
│   ├── api/auth/           # NextAuth route handler
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── Navbar.tsx
│   └── ui/                 # Shared UI primitives (Button, Card, Input, etc.)
├── lib/
│   ├── axios.ts            # Axios instance with base URL
│   └── utils.ts
├── providers/
│   └── ReactQueryProvider.tsx
├── stores/
│   └── auth.ts             # Zustand auth store
└── types/
    ├── blog.ts
    └── user.ts
```

---

## Contributor

**Timothy Wewengkang**
Full-Stack Web Development Student — Purwadhika Digital Technology School
