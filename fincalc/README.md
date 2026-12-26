# FinCalc — Personal Finance Calculator Hub (US & UK)

A production-ready **Next.js 14 (App Router) + Tailwind CSS** starter for a
high-traffic, display-ad-monetized personal finance calculator site.

This repo ships the **homepage hub** and the **flagship Mortgage Repayment
Calculator** fully built, plus all the legal/trust pages, SEO plumbing and ad
placeholders you need to apply for Google AdSense. The other nine calculators
are registered as "coming soon" cards — add them one file at a time.

---

## Quick start

```bash
npm install
cp .env.local.example .env.local   # fill in later; it runs fine empty
npm run dev                         # http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

The project builds clean with zero type errors. Every page is **statically
prerendered** (great LCP) and the homepage ships ~95 kB of First Load JS.

---

## Deploy free to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset auto-detects **Next.js**. Click **Deploy**.
4. Add your custom domain under **Project → Settings → Domains**.
5. Set environment variables (Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com`
   - `NEXT_PUBLIC_ADSENSE_CLIENT` = `ca-pub-XXXXXXXXXXXXXXXX` (after approval)

No config needed — Vercel's free Hobby tier covers this.

---

## Turning on AdSense (after approval)

1. Apply at [adsense.google.com](https://adsense.google.com) **only once the
   site is live on your domain** with real content and the legal pages below.
2. Add your publisher ID to `NEXT_PUBLIC_ADSENSE_CLIENT` and redeploy. The
   loader script in `app/layout.tsx` activates automatically.
3. In the AdSense dashboard create **ad units**, copy each `data-ad-slot` id,
   and pass it to the matching `<AdSlot slot="1234567890" />` in the pages.
   Until you do, each `<AdSlot />` shows a sized placeholder (no layout shift).
4. Edit `public/ads.txt` with your real `google.com, pub-…, DIRECT, …` line.
5. For UK/EEA traffic, install a **Google-certified consent management
   platform** (CMP) — drop its snippet into the marked block in `app/layout.tsx`.

> Ad units reserve height via `minHeight`, so late-loading ads never shift the
> page — this protects your Cumulative Layout Shift (CLS) score.

---

## Project structure

```
app/
  layout.tsx               Root layout: metadata, AdSense loader, CMP slot, header/footer
  page.tsx                 Homepage hub (hero, calculator grid, ad slots, schema)
  globals.css              Tailwind + .input / .ad-slot helpers
  sitemap.ts               Auto sitemap from the calculator registry
  robots.ts                robots.txt
  mortgage-calculator/
    page.tsx               Flagship page: SEO meta, JSON-LD, supporting content, FAQ
    MortgageCalculator.tsx Interactive tool (client component)
  about/ contact/ privacy-policy/ terms/ disclaimer/ cookie-policy/
                           Trust + legal pages (templates — see note below)
components/
  Header.tsx  Footer.tsx
  AdSlot.tsx               One component for every ad position (real unit or placeholder)
  CalculatorCard.tsx       Grid card, links live tools / greys out "soon"
  ContentPage.tsx          Shared layout for legal/info pages
lib/
  calculators.ts           Single source of truth for all 10 tools (flip `live` to ship)
  mortgage.ts              Pure, testable mortgage math + currency formatting
public/
  ads.txt                  Placeholder — replace after approval
```

## Adding the next calculator

1. Open `lib/calculators.ts`, set the tool's `live: true`.
2. Create `app/<slug>/page.tsx` (copy the mortgage page as a template) and a
   client component for the tool. Keep a pure math function in `lib/`.
3. That's it — the homepage grid, related-tool links and sitemap update
   automatically from the registry.

---

## Legal pages — important

The pages in `app/privacy-policy`, `/terms`, `/disclaimer`, `/cookie-policy`
are **working templates, not legal advice**. Before launch:

- Replace every `[SITE NAME]`, `[SITE URL]`, `[CONTACT EMAIL]`, `[DATE]`.
- Have them reviewed by a professional, especially for GDPR (UK/EEA) and CCPA.
- Put a real, monitored contact method on `/contact` (required by AdSense).

A full strategy write-up (niche validation, architecture, ad-placement and the
AdSense readiness checklist) accompanies this build in the chat where it was
delivered.
