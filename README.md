# Pakistan Iron Safe Works — Official Website

Official website for **Pakistan Iron Safe Works** (`pakistanironsafeworks.com`), premier manufacturer and shop of heavy-duty iron safes, burglary-resistant vaults, fireproof almirahs, commercial staff lockers and steel office furniture in Aram Bagh, Karachi, Pakistan.

---

## 🌟 Key Features

- **Tech Stack**: Next.js 15 (App Router, React 19, TypeScript strict mode), Tailwind CSS.
- **Bilingual (English + Urdu RTL)**:
  - English default (`/`)
  - Urdu (`/ur`) with `dir="rtl"` and *Noto Nastaliq Urdu* font typography.
- **Catalogue & Live Filtering**: Instant client-side search (Fuse.js) and category filter chips across 12+ seed products.
- **Interactive Size Customizer**: Real-time scalable 2D SVG preview calculating proportions as Height, Width, Depth, Shelves, and Lock configurations are adjusted.
- **Lead Generation**:
  - Direct WhatsApp links pre-filled with contextual messages (product name, dimensions, or custom specifications).
  - Tap-to-call direct workshop hotline (`0333 3814911`).
  - Request a Quote form with Zod schema validation, Pakistani phone regex (`03XX-XXXXXXX`), and honeypot spam protection.
- **Local SEO & Schema.org**:
  - Automated `LocalBusiness` / `Store` structured data JSON-LD.
  - Automated `Product`, `BreadcrumbList`, and `FAQPage` schemas.
  - Automated XML sitemap (`/sitemap.xml`) and `robots.txt`.
- **Zero Fabricated Claims**: Built strictly following verified business data (4.1★ on Google, Aram Bagh address) with no invented certifications or ratings.

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 20
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/mahmedjavd2231/Pakistanironsafeworks.git
cd Pakistanironsafeworks

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for English, or [http://localhost:3000/ur](http://localhost:3000/ur) for Urdu.

---

## 🛠️ Build & Verification Scripts

```bash
# Type check TypeScript without emitting files
npm run typecheck

# Build for production (SSG static export of all 71 pages)
npm run build

# Start production server
npm run start
```

---

## 📁 Project Structure

```
/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx              # Root localized layout (fonts, header, footer, JSON-LD)
│   │   ├── page.tsx                # Home page with all wireframe sections
│   │   ├── products/               # Catalogue & Category pages
│   │   │   ├── page.tsx            # All products with search & filter chips
│   │   │   └── [category]/         # Category listing & product detail pages
│   │   ├── custom-safes/page.tsx   # Custom safe builder & SizeCustomizer
│   │   ├── quote/page.tsx          # Direct workshop quote form
│   │   ├── about/page.tsx          # Company history & craftsmanship
│   │   ├── contact/page.tsx        # Showroom map, address & hours
│   │   ├── gallery/page.tsx        # Workshop & showroom photo gallery with lightbox
│   │   ├── faq/page.tsx            # Frequently asked questions
│   │   ├── blog/                   # Buying guides & educational articles
│   │   ├── privacy/page.tsx        # Privacy policy
│   │   ├── terms/page.tsx          # Terms & conditions
│   │   └── not-found.tsx           # Branded 404 page
│   ├── api/quote/route.ts          # Quote API route with email delivery & honeypot
│   ├── sitemap.ts                  # XML Sitemap generator
│   ├── robots.ts                   # Robots.txt generator
│   └── manifest.ts                 # PWA web manifest
├── components/
│   ├── ui/                         # Atomic primitives (Button)
│   └── site/                       # Header, Footer, StickyActionBar, ProductCard, SizeCustomizer, MapEmbed...
├── content/
│   ├── site.json                   # Verified business facts, phone, hours, rating
│   ├── categories.json             # Product categories
│   ├── products.json               # Product catalogue data & specs
│   ├── faq.json                    # FAQ question & answer bank (EN + UR)
│   └── gallery.json                # Gallery items
├── messages/
│   ├── en.json                     # English translation dictionary
│   └── ur.json                     # Urdu translation dictionary
├── lib/
│   ├── schema.ts                   # Zod schemas (Product, Category, QuoteInput)
│   ├── products.ts                 # Product and category query helpers
│   ├── hours.ts                    # Karachi store hours status calculator
│   ├── whatsapp.ts                 # WhatsApp deep link builder
│   └── seo.ts                      # JSON-LD structured data generators
└── public/
    ├── brand/                      # Vector SVG brand assets (icons, logo lockups)
    └── placeholders/               # High-contrast steel placeholder SVGs
```

---

## 📝 How to Update Products & Business Info

### 1. Changing Phone Number or WhatsApp
Edit [`content/site.json`](content/site.json):
```json
{
  "phoneDisplay": "0333 3814911",
  "phoneTel": "+923333814911",
  "whatsappNumber": "923333814911"
}
```

### 2. Adding a New Product
Open [`content/products.json`](content/products.json) and add an entry following the Zod schema:
```json
{
  "slug": "jewelry-safe-double-door",
  "category": "safes",
  "name": "Jewelry Safe Double Door",
  "name_ur": "ڈبل ڈور جیولری سیف",
  "short": "Double-door iron safe for jewelry shops.",
  "short_ur": "جیولرز کے لیے خصوصی ڈبل ڈور تجوری۔",
  "features": ["Reinforced double door", "Cash deposit drawer"],
  "tags": ["heavy-duty", "custom-size"],
  "specs": {
    "Outer size (H×W×D)": "48×30×24 in",
    "Lock type": "Digital keypad + Master key"
  },
  "images": [
    { "src": "/placeholders/safe-placeholder.svg", "alt": "Jewelry Safe" }
  ],
  "featured": true,
  "customSize": true,
  "status": "published"
}
```

---

## 🌐 Deployment to Vercel

1. Push your changes to GitHub:
   ```bash
   git add .
   git commit -m "Complete Pakistan Iron Safe Works website implementation"
   git push origin main
   ```
2. In [Vercel](https://vercel.com), import the repository `mahmedjavd2231/Pakistanironsafeworks`.
3. Add environment variables from `.env.example` (e.g. `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`).
4. Click **Deploy**. Vercel will automatically build and publish the website.


## Admin panel (Sanity)
Products, categories and gallery photos are managed at `/studio` (Sanity Studio). The website reads them from Sanity and falls back to `content/*.json` if Sanity is unreachable or empty. See [docs/ADMIN_GUIDE.md](docs/ADMIN_GUIDE.md) for setup and daily use.
