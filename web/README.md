# Croupier Web

Marketing site and blog for [Croupier](https://github.com/kimjune01/croupier). React + Vite + Tailwind CSS v4.

## Run

```bash
pnpm install
pnpm dev        # dev server on :5173
pnpm build      # production build to dist/
```

## Structure

```
web/
├── src/
│   ├── App.tsx               # SPA router (home, /blog, /blog/:slug, /login)
│   ├── main.tsx              # Entry point
│   ├── index.css             # Tailwind theme + prose styles
│   └── components/
│       ├── Navbar.tsx         # Sticky nav with anchor links + /blog + /login
│       ├── Hero.tsx           # "Ad attribution that can't be hijacked."
│       ├── Problem.tsx        # Three pain points (hijacking, unverifiable, self-reporting)
│       ├── HowItWorks.tsx     # Issue → Blind → Pull → Embed → Carry → Verify
│       ├── Demo.tsx           # Interactive coupon flow demo
│       ├── ValueProps.tsx     # Advertiser + publisher value props
│       ├── Leaderboard.tsx    # Publisher conversion leaderboard preview
│       ├── Technical.tsx      # Blind signatures, Privacy Pass, Ed25519
│       ├── Pricing.tsx        # Free beta, flat monthly after launch
│       ├── BlogRoll.tsx       # Latest 5 posts on homepage
│       ├── BlogIndex.tsx      # /blog — full post list
│       ├── BlogPost.tsx       # /blog/:slug — markdown rendered with marked
│       ├── Signup.tsx         # Early access CTA
│       ├── Login.tsx          # Login page
│       ├── EarlyAccessDialog.tsx
│       ├── Footer.tsx
│       └── ui/               # Button, Card, SectionHeading
├── public/
│   ├── posts.json            # Blog metadata (slug, title, date, summary)
│   ├── blog/                 # 22 markdown posts
│   ├── leaderboard.json      # Mock leaderboard data
│   ├── llms.txt              # LLM-readable site description
│   ├── robots.txt
│   └── sitemap.xml
└── vite.config.ts            # SPA 404 fallback for client-side routing
```

## Blog system

Blog posts are markdown files in `public/blog/`. Metadata lives in `public/posts.json`.

To add a post:

1. Write a markdown file in `public/blog/{slug}.md`
2. Add an entry to `public/posts.json`:
   ```json
   {
     "slug": "your-post-slug",
     "title": "Your Post Title",
     "date": "2026-03-10",
     "summary": "One-sentence summary for the blog index."
   }
   ```
3. The post is immediately available at `/blog/your-post-slug`

Posts are rendered with [marked](https://marked.js.org/) (GFM enabled). The `.prose` CSS class in `index.css` styles headings, links, tables, code blocks, blockquotes, and embedded iframes.

## Routing

Client-side SPA routing with `pushState`. The Vite config copies `index.html` to `404.html` at build time so hosting platforms (GitHub Pages, Netlify, etc.) serve the SPA for all routes.

| Path | Component |
|---|---|
| `/` | Homepage (all sections) |
| `/blog` | BlogIndex (all posts) |
| `/blog/:slug` | BlogPost (single post) |
| `/login` | Login |

## Theme

Dark theme using Tailwind CSS v4 `@theme` directive:

- **Background:** `#0A0A0B`
- **Text:** `#FAFAF9` / muted `#A1A1AA`
- **Accent green:** `#10B981` (CTAs, links)
- **Accent gold:** `#F59E0B` (brand mark)
- **Fonts:** Inter (body), Playfair Display (headings), JetBrains Mono (code)
