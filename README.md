# A Tale of Two Unions — Wedding Invitation

A Next.js wedding invitation website celebrating the unions of **Manna & Abdul Hadi** and **Hanna & Faseeh Abdullah** on **20 October 2026** at **Parappan Square Convention Center, Venniyur**.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with `Playfair Display` and `Montserrat` via `next/font/google`
- **Icons:** `react-icons`
- **Database:** MongoDB Node.js driver (`mongodb`)
- **Analytics:** `@vercel/analytics`

## Page Sections

The landing page (`src/app/page.tsx`) is organized into six chapters alongside a persistent top bar and footer:

1. **Hero Invitation & Twin Reveal** (`HeroInteractiveStage`)
2. **Sacred Verse & Union** (`StorySection`)
3. **Sacred Verse Meaning & Nikah Countdown** (`NikkahSection`)
4. **Order of Celebration (Nikah & Reception)** (`TimelineSection`)
5. **Blessed By Our Families** (`FamilyBlessingsSection`)
6. **Blessings & Prayers (Guest Book)** (`GuestBookSection`)

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

### Environment Variables

`src/lib/mongodb.ts` reads an optional `MONGODB_URI` environment variable (configured in `.env.local`) for MongoDB connectivity.

> **Note:** `GuestBookSection` fetches and submits guestbook entries via `/api/duas`, which is not yet present under `src/app/api/`.

## Project Structure

```text
├── public/
│   ├── audio/          # Background audio assets
│   └── bgimages/       # Background image assets
└── src/
    ├── app/            # Next.js App Router layout, styles, and main page
    ├── components/     # UI sections and interactive components
    ├── context/        # React context (AudioContext)
    ├── data/           # Static family data
    └── lib/            # Shared utilities (MongoDB client helper)
```

## Deploy

The app can be deployed on [Vercel](https://vercel.com) or any Node.js host that supports Next.js.
