# Helping Hands — A Voice for Voiceless

Official Next.js (App Router), TypeScript, Tailwind CSS, and Lenis smooth-scroll web platform for **Helping Hands** — *An Assistive Technology, Innovation & EdTech Startup*.

## Architecture & Key Features

- **Core Business Verticals**
  1. **Assistive Technology & Accessibility Solutions** (`/services#assistive-tech`, `/products`, `/products/glovecom`)
  2. **Hackathon, Innovation & Startup Development** (`/services#hackathon-startup`, `/programmes`)
  3. **EdTech & Practical Technology Training** (`/services#edtech-training`, `/programmes`)
- **Smooth Scrolling (`lenis`)**: Configured via `src/components/providers/LenisProvider.tsx` with `prefers-reduced-motion: reduce` support, anchor hash offset handling for the sticky 72px header, and route-change scroll reset.
- **Categorised Enquiry Routing & Anti-Spam** (`/contact`, `/api/enquiries`): Zod client + server schema validation, `?type=` query pre-selection (`glovecom-pilot`, `assistive-tech`, `hackathon-startup`, `edtech-training`, `programme-enquiry`, `partnership`, `general`), hidden honeypot field, IP rate limiting, optional Resend email alerts, optional Turnstile verification, and pre-filled WhatsApp CTA (`https://wa.me/...`).
- **2023–2026 Chronological Milestones** (`/achievements`): Interactive year and category filters transparently separating wins, finalists, showcases, incubation, and clinical validation with documentary verification flags.
- **Role-Protected Admin CMS** (`/admin`, `/admin/login`): Scrypt-verified credentials + HMAC-signed HTTP-only cookie session, login rate limiting, enquiry status management & CSV export, 2023–2026 milestone verification toggles, homepage/founder/contact channel editor, and GloveCom stage management.
- **SEO & Security**: Per-page metadata, Open Graph image generator (`/opengraph-image`), JSON-LD (`Organization`, `Product`, `BreadcrumbList`), `/sitemap.xml`, `/robots.txt`, and HTTP security headers (`next.config.ts`).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables by copying `.env.example` to `.env.local`:
   - Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.
   - Add confirmed operational channels (`NEXT_PUBLIC_WHATSAPP_NUMBER`, email/phone/location via `.env.local` or `/admin`).
3. Run development server:
   ```bash
   npm run dev
   ```
4. Verify lint, typecheck, and production build:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
