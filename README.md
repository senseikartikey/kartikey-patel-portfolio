# Kartikey Patel – Portfolio

Personal portfolio website, built with the **Next.js App Router**.

> Previously this file was wrapped in a `/* … */` block and rendered as raw text
> on GitHub – this is the same content, un-commented.

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **Heroicons** for icons
- `next-seo`, Open Graph tags, `sitemap.xml`, `robots.txt` for SEO
- `sharp` for image optimisation
- ESLint + Prettier

## Structure

| Path | Contents |
|------|----------|
| `app/` | Root layout, global styles, page entry (`page.tsx`). |
| `src/components/layout/` | `Header`, `Footer`. |
| `src/components/sections/` | `Hero`, `Experience`, `Projects`, `MyWork`, `Skills`, `Contact`. |
| `src/lib/` | Font config. |
| `locales/en.json` | UI copy. |
| `public/images/` | Project shots and company logos. |

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in any values you use
npm run dev                        # http://localhost:3000
```

Other scripts:

```bash
npm run build     # production build
npm run start     # serve the build
npm run lint      # ESLint
npm run format    # Prettier
```
