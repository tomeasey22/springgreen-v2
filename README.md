# Spring Green — Next.js + Tailwind + Sanity + Vercel

## Stack
| Layer     | Tool         | Purpose                              |
|-----------|--------------|--------------------------------------|
| Framework | Next.js 14   | React + routing + API routes         |
| Styling   | Tailwind CSS | Utility-first CSS                    |
| CMS       | Sanity       | Client edits content without code    |
| Hosting   | Vercel       | Auto-deploys from GitHub             |
| Repo      | GitHub       | Version control                      |
| Forms     | Formspree    | Contact form emails (free tier)      |

---

## Phase 1 — Run It Locally

### 1. Prerequisites
Install these if you haven't already:
- **Node.js** (v18+) — nodejs.org
- **Git** — git-scm.com
- **VS Code** — code.visualstudio.com

### 2. Install dependencies
```bash
cd springgreen
npm install
```

### 3. Set up environment variables
```bash
cp .env.local.example .env.local
```
Leave it as-is for now — the site has fallback data and works without Sanity connected.

### 4. Run the dev server
```bash
npm run dev
```
Open http://localhost:3000 — you should see the full site.

---

## Phase 2 — Connect Sanity CMS

### 1. Create a Sanity project
1. Go to **sanity.io** and sign up (free)
2. Click **Create new project**
3. Name it `springgreen`, choose `production` dataset
4. Copy your **Project ID** from the dashboard

### 2. Add credentials to .env.local
```
NEXT_PUBLIC_SANITY_PROJECT_ID=paste_your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

### 3. Install Sanity CLI and deploy the studio
```bash
npm install -g sanity@latest
sanity login
sanity deploy
```
Your client CMS will be live at `https://springgreen.sanity.studio`

### 4. Add your content
Visit http://localhost:3000/studio to access the CMS locally.
Add services, testimonials, gallery images and site settings.
The site updates automatically when you save content.

---

## Phase 3 — Connect Formspree (contact form emails)

1. Go to **formspree.io** and sign up free
2. Click **New Form**, name it "Spring Green Enquiries"
3. Copy your form ID (looks like `xpzgkrqj`)
4. Add to `.env.local`:
```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id
```
Now contact form submissions land in your email inbox.

---

## Phase 4 — Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial Spring Green site"
# Create a new repo at github.com, then:
git remote add origin https://github.com/yourusername/springgreen.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to **vercel.com** and sign up with GitHub
2. Click **Add New Project** → import your `springgreen` repo
3. Add your environment variables (copy from .env.local)
4. Click **Deploy**

Your site is now live at `springgreen.vercel.app` 🎉

### 3. Auto-deploys
Every `git push` to `main` triggers a new deployment automatically.
Content changes in Sanity go live within 60 seconds (ISR revalidation).

---

## Phase 5 — Custom Domain (optional)

1. Buy `springgreengardens.co.uk` from Namecheap (~£10/yr)
2. In Vercel: Settings → Domains → Add domain
3. Follow the DNS instructions (takes ~10 minutes)

---

## Customising the Site

### Change brand colours
Edit `tailwind.config.js` → `theme.extend.colors`

### Change content (without CMS)
Edit the fallback data in `src/app/page.tsx` — the arrays at the top.

### Add your real photos
1. Upload to Sanity studio → Gallery Images
2. Or replace Unsplash URLs in `src/components/sections/index.tsx`

### Add a new page (e.g. /about)
Create `src/app/about/page.tsx` — Next.js handles routing automatically.

### Update metadata/SEO
Edit `src/app/layout.tsx` → the `metadata` object.

---

## Project Structure
```
springgreen/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   ├── page.tsx            # Home page (fetches from Sanity)
│   │   ├── globals.css         # Tailwind + brand fonts
│   │   ├── studio/             # Sanity CMS at /studio
│   │   └── api/contact/        # Contact form API route
│   └── components/
│       ├── layout/
│       │   ├── Navbar.tsx
│       │   └── Footer.tsx
│       ├── sections/
│       │   ├── Hero.tsx
│       │   ├── StatsBar.tsx
│       │   ├── Services.tsx
│       │   ├── About.tsx
│       │   ├── Process.tsx
│       │   ├── Testimonials.tsx
│       │   ├── Gallery.tsx
│       │   ├── CtaBanner.tsx
│       │   └── Contact.tsx
│       └── ui/
│           └── ScrollReveal.tsx
├── sanity/
│   └── schemas/                # CMS content types
│       ├── siteSettings.ts
│       ├── service.ts
│       ├── testimonial.ts
│       ├── galleryImage.ts
│       └── index.ts
├── sanity.config.ts            # Sanity studio config
├── tailwind.config.js
├── next.config.js
└── .env.local.example          # Copy to .env.local
```

---

## Reusing This for Other Clients

1. Duplicate the repo: `cp -r springgreen newclient`
2. Change brand colours in `tailwind.config.js`
3. Update business name/content in `page.tsx` fallbacks
4. Create a new Sanity project for the new client
5. Deploy to a new Vercel project

**80–90% of the code is identical between clients.**
You're selling a polished template system, not building from scratch each time.
