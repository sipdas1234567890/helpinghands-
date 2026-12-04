# Helping Hands — A Voice for Voiceless

Pure static **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lenis** smooth-scroll website for **Helping Hands** — *An Assistive Technology, Innovation & EdTech Startup*.

## Architecture & Key Features

- **100% Static Export (`output: "export"`)**: Pre-renders all pages to static HTML/CSS/JS under `out/`, ready for Vercel Static, GitHub Pages, Cloudflare Pages, or any static CDN—with zero backend server or database dependencies.
- **Core Business Verticals**
  1. **Assistive Technology & Accessibility Solutions** (`/services#assistive-tech`, `/products`, `/products/glovecom`)
  2. **Hackathon, Innovation & Startup Development** (`/services#hackathon-startup`, `/programmes`)
  3. **EdTech & Practical Technology Training** (`/services#edtech-training`, `/programmes`)
- **Smooth Scrolling (`lenis`)**: Configured via `src/components/providers/LenisProvider.tsx` with `prefers-reduced-motion: reduce` support, anchor hash offset handling for the sticky `72px` header, and route-change scroll reset.
- **Categorised Enquiry Routing** (`/contact`): Client-side Zod schema validation, `?type=` query pre-selection (`glovecom-pilot`, `assistive-tech`, `hackathon-startup`, `edtech-training`, `programme-enquiry`, `partnership`, `general`), hidden honeypot field, optional static form endpoint (`NEXT_PUBLIC_FORM_ENDPOINT`), formatted summary copy, email draft (`mailto:`), and pre-filled WhatsApp CTA (`https://wa.me/...`).
- **2023–2026 Chronological Milestones** (`/achievements`): Interactive year and category filters transparently separating wins, finalists, showcases, incubation, and clinical validation with documentary verification flags.
- **SEO & Edge Security**: Per-page metadata, static Open Graph image (`/opengraph-image`), JSON-LD (`Organization`, `Product`, `BreadcrumbList`), `/sitemap.xml`, `/robots.txt`, and HTTP security headers configured in `vercel.json`.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: copy `.env.example` to `.env.local` (or set in Vercel Project Settings) for confirmed official channels or static form endpoint (`NEXT_PUBLIC_FORM_ENDPOINT`).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build static bundle (`out/`):
   ```bash
   npm run build
   ```
