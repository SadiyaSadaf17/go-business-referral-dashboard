# Go Business – Referral Dashboard

A production-ready referral dashboard built with React 19, React Router v7, and Vite. Authenticate with JWT, view metrics and service summaries, share referral links, search and sort referrals, and drill into individual referral details.

## Tech Stack

- **React 19+** with Vite
- **React Router DOM v7+**
- **JavaScript** (no TypeScript)
- **CSS Modules** + global styles
- **js-cookie** for JWT storage
- **Fetch API** for HTTP requests

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Test Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | `admin@example.com` |
| Password | `admin123`          |

## Project Structure

```
src/
├── components/
│   ├── Navbar/
│   ├── Footer/
│   ├── ProtectedRoute/
│   ├── OverviewCard/
│   ├── ServiceSummary/
│   ├── ShareReferral/
│   ├── ReferralTable/
│   ├── Pagination/
│   ├── Loader/
│   └── ErrorView/
├── pages/
│   ├── Login/
│   ├── Dashboard/
│   ├── ReferralDetails/
│   └── NotFound/
├── utils/
│   ├── api.js
│   └── formatters.js
├── App.jsx
└── main.jsx
```

## Features

- **Authentication** – JWT sign-in with cookie storage; protected routes redirect unauthenticated users to `/login`
- **Dashboard** – Overview metrics, service summary, shareable referral link/code with clipboard copy
- **Referrals table** – Search, sort by date, client-side pagination (10 rows per page)
- **Referral details** – Per-referral view with formatted date and profit
- **Loading & error states** – Accessible loaders and alert messages
- **Responsive layout** – Mobile-friendly design

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/signin` | POST | Login |
| `/api/referrals` | GET | List referrals (supports `search`, `sort`) |
| `/api/referrals?id={id}` | GET | Single referral |

Base URL: `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com`

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run preview` | Preview production build |

## Deploy to Vercel

### Option 1: Vercel CLI

1. Install the CLI: `npm i -g vercel`
2. From the project root, run: `vercel`
3. Follow the prompts (framework preset: **Vite**)
4. For production: `vercel --prod`

### Option 2: Git Integration

1. Push this repository to GitHub, GitLab, or Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository
3. Vercel auto-detects Vite. Use these settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Deploy

The included `vercel.json` configures SPA rewrites so client-side routes (`/referral/:id`, etc.) work correctly.

## License

© 2024 Go Business
