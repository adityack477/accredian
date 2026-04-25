# Accredian Enterprise - Partial Clone

A pixel-faithful, production-grade recreation of [enterprise.accredian.com](https://enterprise.accredian.com/) built with **Next.js 15 App Router**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Live Demo

Vercel - https://accredian-lilac-alpha.vercel.app/

---

## 🛠 Setup Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### Local Development

```bash
git clone <your-repo-url>
cd accredian-enterprise
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) and deploy with one click.

---

## 📐 Approach Taken

### Architecture
- **Next.js App Router** (`app/` directory) for modern file-based routing
- **Server + Client Components** - interactive UI uses `"use client"`, static sections are server-rendered by default
- **API Routes** - `/api/leads` for lead capture with file-based JSON persistence (swap for DB in production)

### Component Structure

```
app/
├── page.tsx                  # Root page - composes all sections
├── layout.tsx                # Root layout with metadata
├── globals.css               # Global styles + Tailwind + animations
├── api/
│   └── leads/
│       └── route.ts          # POST/GET API for lead capture
└── components/
    ├── Navbar.tsx             # Sticky responsive navigation
    ├── Hero.tsx               # Landing hero with animated entry
    ├── Stats.tsx              # Track record numbers (10K+, 200+, 5K+)
    ├── Partners.tsx           # Partner logos (Reliance, HCL, IBM...)
    ├── AccredianEdge.tsx      # 7 key differentiators in card grid
    ├── DomainExpertise.tsx    # 7 domain specialisations
    ├── CourseSegmentation.tsx # 4 course types (gradient cards)
    ├── SkillEnhancement.tsx   # Who should join + 4 audience cards
    ├── CATFramework.tsx       # Concept → Application → Tools circles
    ├── HowItWorks.tsx         # 3-step delivery process + CTA banner
    ├── FAQs.tsx               # Tabbed accordion FAQ
    ├── Testimonials.tsx       # Interactive partner testimonials
    ├── ContactForm.tsx        # Lead capture form with validation
    └── Footer.tsx             # Full footer with social links + CTA band
```

### Styling Philosophy
- Tailwind CSS utility-first - zero external UI library dependencies
- Custom CSS animations for hero entrance and card hovers
- Brand colours extracted from the reference screenshot: `#0066CC` primary, `#00C48C` accent
- Mobile-first responsive grid: `grid-cols-1 → sm:grid-cols-2 → lg:grid-cols-4`

---

## 🤖 AI Usage Explanation

### Where Claude AI helped
- **Scaffolding component shells** - initial JSX structure for each section based on the screenshot
- **SVG icon paths** - sourced heroicons-style SVG markup for domain/feature icons
- **Tailwind class suggestions** - gradient and shadow utility combinations
- **API route boilerplate** - Next.js route handler pattern for POST/GET

### What I modified / improved manually
- **Visual hierarchy** - adjusted font sizes, spacing, and card layouts to better match the reference screenshot
- **Interaction design** - added hover animations (scale, color transitions, floating effects) beyond what AI generated
- **Form validation logic** - custom client-side validation with per-field error states
- **FAQ category state** - cross-category open index reset on tab switch
- **Testimonial interactivity** - click-to-activate card system with dynamic border colors per company
- **CAT Framework visuals** - overlapping circle design with gradient fills matching the brand
- **Footer CTA band** - separate gradient band above the main footer content

### Incorrect AI-generated code & fixes
- AI initially used `<form onSubmit>` pattern which conflicts with Next.js client components - replaced with `onClick` handler on the submit button with `e.preventDefault()` inside the handler
- AI generated `useRouter` for scroll navigation - removed in favour of native anchor `href="#section-id"` with `scroll-smooth` on `<html>`
- Tailwind `group-hover` classes were sometimes ordered incorrectly - manually reordered to ensure specificity worked as expected

---

## ⚡ Improvements with More Time

1. **Database integration** - Replace `leads.json` file storage with PostgreSQL (via Prisma) or Supabase for production-grade lead management
2. **Email notifications** - Integrate Resend or SendGrid to auto-email the team on new lead submission
3. **Admin dashboard** - `/admin/leads` page with table view, filters, and CSV export of all captured leads
4. **Animations** - Add Framer Motion scroll-triggered animations for each section entrance
5. **Image optimisation** - Replace SVG hero illustration with actual Next.js `<Image>` optimised assets matching the reference
6. **Analytics** - Add Vercel Analytics + custom events for CTA button clicks and form submissions
7. **i18n** - Multi-language support using `next-intl` for global enterprise clients
8. **CMS integration** - Connect testimonials, FAQs, and domain content to a headless CMS (Contentful / Sanity) for easy content updates without deploys
9. **SEO** - Add structured data (JSON-LD), sitemap.xml, and robots.txt
10. **Performance** - Lazy-load below-the-fold sections with React `Suspense` boundaries

---

## 🧪 Bonus Features Implemented

- ✅ **Lead capture form** - Full form with client-side validation (name, email, company, team size, domain)
- ✅ **API integration** - Next.js API route (`/api/leads`) persists data server-side
- ✅ **Animations** - CSS keyframe entrance animation on hero, hover transitions on all cards
- ✅ **SEO** - Metadata exported from `layout.tsx` with title, description, and keywords
- ✅ **Responsive** - Fully mobile-first across all 13 sections

---

## 📦 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15 | Framework (App Router) |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Utility-first styling |
| React | 19 | UI library |
| Node.js fs | built-in | Lead data persistence |

---

© 2026 - Built for Accredian Enterprise by Aditya Kadam
