# জেলা দখল (JelaDokhol) — Claude Code End-to-End PWA Execution Plan

> **Target Builder:** AR Tanveer (Product Designer & Solo AI-Assisted Founder)  
> **Delivery Mode:** Mobile-First Web App / PWA + Desktop Live Command Board  
> **Primary Market:** Bangladesh (All 64 Districts, 18–40 Facebook/Messenger/Reels Audience + Local F-Commerce Pages & SMEs)  
> **Core Promise:** Turn Bangladesh's 64-district regional pride into an addictive, always-fresh live map competition + cultural District Passport + ultra-affordable local business micro-billboards—built to survive 100K+ viral spikes on a **$0–$25/month** solo-founder stack.

---
> **Competitive Differentiation Note (vs. `jelajuddho.com`):** `jelajuddho.com` already exists as a free button-tap clicker with a list leaderboard and no map. **জেলা দখল (`jeladokhol.com`)** MUST visually and functionally stand apart on first load:
> 1. **Above-the-fold interactive 64-district SVG Map** (territory capture, color heat, live floating stickers & shields directly on districts — NOT a generic tap button).
> 2. **Territory Takeover & Business Billboard (`৳50` District Captain with clickable FB Page/Business link)** + `৳10` Boost / `৳15` Attack / `৳20` Shield micro-payments via bKash.
> 3. **District Passport (`📍 জেলা পরিচিতি`)** with real Wikimedia Commons photos, famous food/spots/dialogue, and a `+2` daily mini-quiz.
> 4. **Weekly Rotating Cultural Themes** + permanent Hall of Fame + transparent FCFS `৳1,000 / 3-day` Footer Sponsor Queue.

## 1. Product Overview & Anti-Spike-and-Die Strategy

### 1.1 Market Validation & Strategic Positioning
- **Proven Demand:** In October 2026, *Unseen Bangladesh* ("আপনি কয়টি জেলা ঘুরেছেন?") hit **80,000+ visitors in week 1** and peaked at **1.3 million visits / 2.2 million pageviews in a single day**—proving Bangladesh's massive organic appetite for interactive 64-district maps and shareable Facebook Story/Feed map cards.
- **The Unclaimed White Space:** Zero live 64-district competitive map, weekly themed battle, sticker attack/defense game, or 64-slot local business micro-billboard exists in Bangladesh.
- **Why It Wins:** Combines three proven Bangladeshi behavioral loops in one 3-button UI:
  1. **Regional Pride & Friendly Banter** (Noakhali vs Barishal vs Cumilla vs Sylhet vs Chattogram vs Dhaka vs Bogura).
  2. **Impulse Micro-Payments & Micro-Marketing** (৳10–৳50 via bKash to boost a district, plant a funny flag, or pin a Facebook Page / business link as the District Captain).
  3. **Cultural Discovery & Shareability** (District Passport with real photos, food, tourist spots, mini-quiz, and 4 watermarked viral PNG share cards).

### 1.2 Anti-Spike-and-Die Retention Engine
Viral novelty sites die in 3–5 days when there is no reason to return. JelaDokhol solves this with **4 zero-maintenance retention loops**:

1. **Weekly Rotating Theme Seasons (Auto-Reset Every Friday 10:00 PM `Asia/Dhaka`):**
   - Every week features a fresh Bangladeshi debate on the exact same UI, resetting district scores to `0` while archiving the previous winner & top sponsors permanently in **হল অব ফেম (`/hall-of-fame`)**:
     - **Week 1:** *“সেরা খাবারের জেলা কোনটা?”* (কুমিল্লার রসমালাই vs বগুড়ার দই vs ঢাকার কাচ্চি vs চট্টগ্রামের মেজবান vs সিলেটের চা)
     - **Week 2:** *“ঘোরার জন্য সেরা জেলা কোনটা?”* (কক্সবাজার vs সিলেট vs বান্দরবান vs রাঙামাটি vs কুয়াকাটা)
     - **Week 3:** *“সবচেয়ে মজার আঞ্চলিক ভাষা কোন জেলার?”*
     - **Week 4:** *“ক্রিকেট ও ফুটবল পাগল সেরা জেলা কোনটা?”*
     - **Seasonal Specials (Configurable in `/admin`):** *“সেরা শীতের পিঠার জেলা”*, *“ঈদের সেরা আড্ডার জেলা”*, *“বিপিএল ক্রেজ”*, *“পহেলা বৈশাখ স্পেশাল”*.
2. **Daily Power Hour (9:00 PM – 10:00 PM `Asia/Dhaka`):**
   - Peak Bangladeshi Facebook scrolling hour. A glowing amber/crimson banner activates automatically: **“⚡ পাওয়ার আওয়ার চলছে — এখন সব ভোট ও বুস্টে ২× পয়েন্ট!”**
   - **Friday 9:00 PM – 10:00 PM** becomes the **“🏆 সাপ্তাহিক ফাইনাল কাউন্টডাউন”** with a live ticking clock—driving peak competitive micro-payments.
3. **Cultural District Passport + Daily Mini-Quiz (`+2` Free Points):**
   - Every district has a static SEO-friendly page (`/d/cumilla`, `/d/sylhet`, etc.) with real photos, famous foods, tourist spots, and a 1-question daily quiz that awards `+2` free points to that district—bringing year-round Google SEO traffic and making brands proud to sponsor.
4. **Watermarked Viral Share Cards (Free + Paid):**
   - Even non-paying users generate 1-tap **"জেলা বাঁচান! SOS"** cards and post them into 100K+ member district Facebook groups, bringing fresh waves of visitors every week.

### 1.3 Strict v1 Non-Goals (Do NOT Build in v1)
- **NO open free-for-all comment box** (prevents spam, abuse, DB bloat, and moderation nightmares). Free users interact via `+1` Daily Vote, integer sticker taps, and `+2` Quiz; custom 80-char slogans/links are **paid-only**.
- **NO user login / registration wall** (zero friction; 1-tap play and pay).
- **NO heavy headless CMS or multi-database setup** (all 64 district cultural facts live in static `src/data/districts-info.json`).
- **NO native iOS/Android app** (mobile-first PWA via Serwist loads instantly from Facebook in-app browser).

---

## 2. Mobile-First + Desktop Command-Board UX & Design System

### 2.1 Typography, Palette & Visual Vibe
- **Vibe:** High-energy Bangladeshi Sports Scoreboard × Festive Cultural Map (crisp, joyful, zero clutter—never looks like a spammy ad site).
- **Fonts (`next/font/google`):**
  - Primary Bangla & Headings: **`Hind Siliguri`** (weights `400, 500, 600, 700`)
  - Numbers, Scores, Badges & English URLs: **`Inter`** (weights `500, 600, 700, 800`, `tabular-nums` on all live scores & countdowns)
- **Color Tokens (Tailwind CSS variables):**
  - Canvas Background: `#F8FAFC` (Light Mode default for high daytime outdoor readability) with Dark Scoreboard header `#062E24`
  - Brand Deep Emerald: `#065F46` (Primary Map & Trust)
  - Power Crimson / Attack: `#E11D48` (Attack Flags, Power Hour, Urgent SOS)
  - Trophy Gold / Captain: `#F59E0B` (Rank #1, District Captain Badge, Theme Partner)
  - Shield Cyan: `#0284C7` (Active 15-min Protection Shield halo)
  - bKash Pink CTA: `#E2136E` (Used exclusively on bKash payment step for instant trust recognition)

### 2.2 Responsive Layout Architecture
#### Mobile-First (`375px–430px`)
1. **Compact Sticky Top Bar (52px):** Logo (`জেলা দখল`), Weekly Theme Pill (`সপ্তাহ ১: সেরা খাবার`), Live Countdown, and Menu/Hall-of-Fame icon.
2. **Conditional Power Hour Banner (36px):** Appears 9:00–10:00 PM `Asia/Dhaka` (`⚡ পাওয়ার আওয়ার! এখন ২× পয়েন্ট — বাকি ৪২:১৫`).
3. **Weekly Theme Partner Strip (Optional, 32px):** *“Powered by [Brand] ↗”* (only renders if active for the week).
4. **Interactive 64-District SVG Map Viewport (~44vh):**
   - Pinch-to-zoom & pan (`react-zoom-pan-pinch` or lightweight SVG transform), Reset Zoom button, heat-map fill intensity by score, glowing gold outline on `#1` district, animated red `🚩` pin on under-attack districts, cyan shield ring on shielded districts, and **floating cultural sticker pop-ups**.
5. **Quick Search + Live War Ticker:**
   - Single-line auto-scrolling Live War Feed ticker (*“🔥 তানভীর (Cognixlab ↗) বরিশালে +৬০ পয়েন্ট দিলেন!”*).
   - Instant Bangla/English search bar: `🔍 নিজের জেলা খুঁজুন (যেমন: কুমিল্লা, Barishal)...`
6. **Top 5 Live Leaderboard + “সব ৬৪ জেলা দেখুন” Expandable List.**
7. **Clean Footer Sponsor Banner:** Active ৳1,000/3-day sponsor banner + subtle `বিজ্ঞাপন দিন (৳১,০০০ / ৩ দিন)` trigger.

#### District Bottom Sheet (Mobile) / Right Drawer (Desktop) — STRICTLY 2 TABS
Tapping any district on the map or leaderboard opens a snappy sheet/drawer with **only 2 tabs**:
- **Tab 1 (Default): `⚔️ যুদ্ধ`**
  - District Header: Bangla + English name, Rank Badge (`#২`), Live Points (`১,৪২০ পয়েন্ট`), gap to next rank (`#১ হতে ৪৫ পয়েন্ট বাকি`).
  - Active Status Banner (if applicable): Active Attack Flag (*“🚩 নোয়াখালী দখল করেছে — বাকি ০৮:১২”*) OR Active Shield (*“🛡️ ঢাল চালু আছে — বাকি ১২:৪০”*).
  - **Featured Captain / Business Card:** Current Captain's Name/Business, 1-line tagline, and clickable `পেজ দেখুন ↗` link (with `rel="noopener noreferrer nofollow"` and `target="_blank"`).
  - **FREE Action Row (2 side-by-side buttons):**
    - `👍 ফ্রি ভোট (+১)` (turns to `আজকের ভোট দেওয়া হয়েছে ✅` after use)
    - `📤 SOS কার্ড শেয়ার` (FREE watermarked share card!)
  - **Quick Free Sticker Tap Row:** 5 compact emoji pills that increment an integer counter and launch a floating sticker on the map (zero DB text rows).
  - **STRICTLY 3 Clear Paid Action Buttons (Zero Confusion):**
    1. `⚡ সুপার বুস্ট — ৳১০` (*+২০ পয়েন্ট + স্লোগান + স্টিকার বৃষ্টি*)
    2. `🚩 অ্যাটাক (৳১৫) / 🛡️ ঢাল (৳২০)` (*অন্য জেলায় পতাকা বসান বা নিজের জেলা বাঁচান*)
    3. `👑 জেলার ক্যাপ্টেন + পেজ লিংক — ৳৫০` (*২৪ ঘণ্টা নিজের পেজ/বিজনেস পিন করুন*)
  - **Recent War Logs:** Last 20 paid slogans/attacks for this district (with 1-tap `রিপোর্ট` flag icon).
- **Tab 2: `📍 জেলা পরিচিতি` (District Passport)**
  - 3–4 swipeable WebP photo carousel (with Wikimedia Commons attribution caption).
  - **বিখ্যাত খাবার** (chips), **সেরা ঘোরার জায়গা** (chips), **আঞ্চলিক ডায়ালগ** (styled quote card), **৩টি চমকপ্রদ তথ্য** (bullet list).
  - **🎯 আজকের মিনি-কুইজ (+২ ফ্রি পয়েন্ট):** 1 multiple-choice question about that district. Correct answer immediately awards `+2` points to the district (1 quiz reward/day/user).
  - Link to full SEO page: `পূর্ণ জেলা পেজ দেখুন (/d/[slug]) ↗`.

#### Desktop Command Board (`>=1024px`)
- **Split-Screen Layout (No vertical scrolling needed to feel the live war):**
  - **Left 60%:** Full-height interactive 64-district SVG Map with rich hover tooltips (District Name, Rank, Points, Captain, Active Sticker/Shield) + live floating sticker pop-ups.
  - **Right 40%:** Sticky Live War Feed ticker on top → Search bar → Full 64-district scrollable Leaderboard (clicking any row opens the District 2-Tab Drawer overlay on the right) → Footer Sponsor Card pinned cleanly at bottom.

### 2.3 10 Custom Bangladeshi Cultural Stickers & Floating Animation Spec
Define in `src/data/stickers.ts`:

| ID | Category | Emoji / Icon | Bangla Label | Usage |
|---|---|---|---|---|
| `kacchi` | Support | 🍲 | কাচ্চি | Free tap / ৳10 Boost |
| `roshmalai` | Support | 🍮 | রসমালাই | Free tap / ৳10 Boost |
| `cha` | Support | ☕ | সাতরঙা চা | Free tap / ৳10 Boost |
| `crown` | Support | 👑 | রাজা | ৳50 Captain / Boost |
| `fire` | Support | 🔥 | আগুন | Free tap / ৳10 Boost |
| `flag` | Attack | 🚩 | দখল | ৳15 Rival Attack |
| `egg` | Attack | 🥚 | ঘোড়ার ডিম | ৳15 Rival Attack |
| `clown` | Attack | 🤡 | চাপা | ৳15 Rival Attack |
| `roadblock` | Attack | 🚧 | রাস্তা বন্ধ | ৳15 Rival Attack |
| `heartbreak` | Attack | 💔 | মন ভাঙা | ৳15 Rival Attack |

- **Floating Map Pop-Up Animation Spec (Framer Motion / CSS Keyframes):**
  - Each district SVG path has a precomputed centroid `(cx, cy)` in `src/data/district-centroids.ts`.
  - When a user taps a sticker or a new paid boost arrives in the 6-second poll diff, spawn 1 particle (free tap) or a 6-particle burst (paid boost/attack) anchored at `(cx, cy)` that floats upward `-48px` to `-80px` with slight horizontal sine sway (`±14px`), scales `0.6 → 1.15 → 0.9`, and fades out over `1.4s`.
  - **Performance Guardrail:** Cap active floating particles on screen at **18 max** (FIFO queue) and honor `prefers-reduced-motion: reduce` so ৳8,000 budget Android phones stay at 60fps.

---

## 3. Exact Battle Pricing, Dual-Mode bKash Payments & Non-Greedy Sponsor Queue

### 3.1 Battle Pricing Matrix
| Tier | Price (BDT) | Points (Normal / Power Hour) | Effect & Duration |
|---|---|---|---|
| **ফ্রি ভোট** | `৳০` | `+১` / `+২` | 1 vote/day per browser+IP hash |
| **ডেইলি মিনি-কুইজ** | `৳০` | `+২` / `+৪` | 1 correct quiz/day per browser+IP hash |
| **⚡ সুপার বুস্ট** | `৳১০` | `+২০` / `+৪০` | 1-line slogan (max 80 chars) + 6× sticker burst + Live War Feed |
| **🚩 পতাকা/স্টিকার অ্যাটাক** | `৳১৫` | `+১০` to attacker's home district (optional) | Plants troll sticker + 80-char tagline on rival district for **15 mins** (or until shielded) + Attack Poster unlocked |
| **🛡️ ঢাল (Shield / Defend)** | `৳২০` | `+২৫` / `+৫০` | Immediately removes rival flag + activates **15-min Attack Shield** on target district |
| **👑 জেলার ক্যাপ্টেন + পেজ প্রোমো** | `৳৫০` (or `current_bid + ৳১০` if outbidding within 24h) | `+৬০` / `+১২০` | Pins Name, Avatar/Logo URL or Initials, 80-char tagline & **Facebook Page / Website URL** on the district's Captain Card for **24 hours** (or until outbid) + Live War Feed + Captain Certificate unlocked |

### 3.2 Dual-Mode bKash Payment Architecture (Day-1 Ready + 1-Env-Var Upgrade)
All payment logic is abstracted behind `src/lib/payments/adapter.ts` controlled by `PAYMENT_MODE`:

#### Mode A: `PAYMENT_MODE=manual_bkash` (Day-1 Default — Zero Gateway / Zero Trade License Needed)
1. User selects action (e.g., `৳১০ সুপার বুস্ট` or `৳৫০ ক্যাপ্টেন`) and fills in slogan / optional FB Page URL.
2. Backend creates a row in `payments` with status `pending_verification` and returns a short reference code (e.g. `JJ-4821`).
3. **bKash Checkout Modal** opens with clean Bangla instructions:
   - Shows exact amount (e.g., `৳৫০`), **AR Tanveer's bKash Number** (`NEXT_PUBLIC_BKASH_NUMBER`) with **1-tap Copy button**, account type badge (`Send Money` or `Payment — PRA`), and a scannable **bKash QR image** (`/public/images/bkash-qr.png`).
   - User completes payment in bKash app, then enters:
     - **bKash TrxID** (10-char alphanumeric, e.g. `BGH7K92M1X` — strictly validated & `UNIQUE` in DB so a TrxID can never be reused!)
     - **Sender Last 4 Digits** (e.g. `4821`)
   - User taps **`ভেরিফাই ও সাবমিট করুন`**.
4. **Instant Admin Alert & Fast Verification:**
   - Server sends an instant **Telegram Bot notification** (free via `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`) to AR Tanveer's phone:  
     `💰 নতুন পেমেন্ট! ৳৫০ (Captain — Cumilla) | TrxID: BGH7K92M1X | Last4: 4821 | Page: fb.com/... → [Approve in /admin]`
   - **Optional Zero-Touch Auto-Match (`/api/webhooks/sms-match`):** Supports an Android SMS Forwarder app on AR Tanveer's bKash phone forwarding incoming `bKash` SMS messages (secured with `SMS_WEBHOOK_SECRET`) to automatically parse `TrxID` + `Tk amount` and call `apply_paid_action` in <3 seconds!
   - **Manual 1-Tap Fallback:** In `/admin`, AR Tanveer sees a clean mobile queue with **`✅ Approve`** and **`❌ Reject`** buttons. Approving atomically executes `apply_paid_action` RPC, adds points, updates Captain/Attack/Shield, and unlocks the user's Share Card (user's modal polls `/api/payments/[id]/status` every 3 seconds and shows instant confetti when approved!).
   - Unverified orders older than 24 hours auto-expire.

> **⚠️ Critical Operational & Legal Note (Include in README & Admin Banner):**  
> Starting Day 1–2 tests with personal bKash `Send Money` is fine for low volume, **but before launching into big Facebook groups, open a free, zero-trade-license bKash Personal Retail Account (PRA)** at [account.bkash.com](https://account.bkash.com/) using your NID + a fresh SIM registered to your NID.  
> **Why:** (1) Personal accounts receiving hundreds of small Send Money transfers risk automated AML/commercial-use freezes; (2) Personal Send Money charges users an extra `৳৫` fee (killing `৳১০` boost conversion), whereas PRA `Payment` has **৳০ fee for users** and supports up to **৳৫ লাখ/month** legally.

#### Mode B: `PAYMENT_MODE=gateway` (1-Env-Var Instant Upgrade)
- Drop-in `GatewayPaymentAdapter` supporting **UddoktaPay / PipraPay / SSLCommerz / bKash PGW**.
- Switching `PAYMENT_MODE=gateway` redirects checkout to the gateway URL and auto-executes `apply_paid_action` via `/api/webhooks/payment-gateway` with cryptographic signature verification. Zero UI or DB schema changes needed.

### 3.3 Non-Greedy Sponsor Slot & Transparent Public Queue
Located in the Footer Sponsor Banner + `/sponsors` modal (triggered by `বিজ্ঞাপন দিন (৳১,০০০ / ৩ দিন)`):

1. **Standard Footer Sponsor — `৳১,০০০ / ৩ দিন` (Strict First-Come-First-Served Queue):**
   - **Fairness Rule:** Nobody can pay extra to cut in front of someone who already booked a `৳১,০০০` slot.
   - **Public Queue Widget inside Modal:** Dynamically fetched from `sponsors` table:
     - `🟢 এখন চলছে: [Brand A] — আর ১ দিন ৪ ঘণ্টা বাকি`
     - `⏳ সিরিয়াল #১: [Brand B] — ১–৩ জানুয়ারি (বুকড)`
     - `✅ সিরিয়াল #২: ফাঁকা — আপনার সম্ভাব্য তারিখ: ৪–৬ জানুয়ারি`
   - **Booking CTA:** Simple form (Brand Name, 1-line Offer, URL, Preferred Contact) + **1-tap WhatsApp pre-filled link** (`wa.me/8801XXXXXXXXX?text=...`) directly to AR Tanveer. Once paid via bKash, AR Tanveer activates/schedules it in 1 click inside `/admin`.
2. **Exclusive Weekly Theme Partner — `৳২,৫০০+` (Only 1 Slot/Week — Separate Tier):**
   - Framed respectfully as *"এই সপ্তাহের থিম পার্টনার"* (never "skip the line"):
   - Displayed right below the Weekly Theme header: *“সপ্তাহ ১: সেরা খাবারের জেলা — Powered by [Brand Name] ↗”* + featured in the Weekly Champion Trophy Share Card.
   - Urgent brands wanting immediate top-of-page visibility request this separate slot (starting at `৳২,৫০০` or best offer for that week), keeping the `৳১,০০০` queue 100% fair and non-greedy.

---

## 4. 4 Watermarked Viral Share Cards & Dynamic OG Engine

Every share card is generated client-side as a crisp high-DPI PNG (`2x` pixel ratio via `html-to-image`) in **both `9:16` (1080×1920 FB/IG Story) and `1:1` (1080×1080 Feed/Group Post)** with 1-tap **`ডাউনলোড করুন`** and **`শেয়ার করুন`** (Web Share API with file attachment fallback).

### Mandatory Brand Watermark Footer (On ALL 4 Cards)
Bottom bar on every card:
- Bold Logo Badge: **`জেলা দখল • JELADOKHOL.COM`**
- Call-to-action line: **`আপনার জেলা এখন কত নম্বরে? ভোট দিন → jeladokhol.com`**

### The 4 Card Templates (`src/components/share-cards/`)
1. **🆘 “জেলা বাঁচান!” SOS Alert Card (100% FREE for Every User):**
   - Headline: *“জরুরি! [জেলা] এখন #[র‍্যাংক] নম্বরে!”*
   - Subtext: *“#১ হতে আর মাত্র [X] পয়েন্ট বাকি — এখনই ফ্রি ভোট দিন!”*
   - Visual: Mini Top-3 leaderboard bar + highlighted district silhouette + Weekly Theme pill.
2. **🚩 “ব্রেকিং নিউজ: দখল!” Attack Poster (Unlocked on ৳15 Attack):**
   - Newspaper/TV Breaking News aesthetic (bold crimson header).
   - Headline: *“ব্রেকিং নিউজ: [টার্গেট জেলা] দখল করল [অ্যাটাকার জেলা]! 🚩”*
   - Shows the troll sticker, 80-char tagline, and *“সৌজন্যে: [নাম / পেজের নাম]”*.
3. **👑 “জেলার ক্যাপ্টেন / যোদ্ধা” Certificate (Unlocked on ৳10 Boost or ৳50 Captain):**
   - Gold-bordered official badge card: *“[জেলা]-র অফিসিয়াল ক্যাপ্টেন / যোদ্ধা”*
   - Displays User/Business Name, FB Page handle, slogan, points contributed, and Season Week #.
4. **🏆 “সাপ্তাহিক চ্যাম্পিয়ন” Trophy Card (Auto-Available on Friday 10 PM Season End):**
   - Headline: *“সপ্তাহ #[N] চ্যাম্পিয়ন: [বিজয়ী জেলা] 🏆”*
   - Displays winning score, Weekly Theme title, Top 3 Sponsors/Captains of that district, and Theme Partner credit.

### Dynamic Open Graph Previews (`/api/og/district/[slug]`)
- Built with `next/og` (`ImageResponse`, Edge Runtime) loading `Hind Siliguri` font.
- Sharing `https://jeladokhol.com/d/cumilla` on Facebook/Messenger automatically renders a live `1200×630` card showing Cumilla's current rank, live score, active Captain, and *"ভোট দিয়ে কুমিল্লাকে #১ করুন!"*.

---

## 5. High-Traffic, Solo-Founder, Low-Maintenance Architecture

### 5.1 Tech Stack & Monthly Cost
- **Framework:** Next.js 15 (App Router, TypeScript, React 19)
- **Styling & UI:** Tailwind CSS v4 + shadcn/ui (Sheet, Tabs, Dialog, Badge, Input) + Framer Motion
- **PWA:** `@serwist/next` (offline shell, Add to Home Screen manifest, icons)
- **Map:** Open-source 64-district SVG paths from `arifulsunny/Selectable-BD-Map` converted into a clean typed React component (`src/components/map/BangladeshMap.tsx`) with `data-district-slug` on every `<path>`.
- **Database:** Single Supabase Postgres project (Free Tier = 500 MB DB, 50K MAU; Pro = $25/mo only if sustained viral traffic).
- **Hosting & Edge Cache:** Vercel Hobby ($0) → Vercel Pro ($20/mo if sustained 1M+ views) + Cloudflare DNS Free.
- **Estimated Cost:** **$0/month at launch** (only domain ~৳1,500/yr); **$20–$45/month** even at massive viral scale.

### 5.2 100K+ Concurrent Viral Spike Protection
- **NEVER let 100,000 browsers open direct Supabase Realtime WebSockets or query Postgres directly.**
- Instead, serve the entire map + 64-district leaderboard + active war feed + active sponsor from **ONE single Edge-cached endpoint**:
  - `GET /api/map-state` returns a compact `~18 KB` gzipped JSON payload.
  - Response header: `Cache-Control: public, s-maxage=5, stale-while-revalidate=15`.
  - Clients poll `/api/map-state` every **6 seconds** (paused automatically when `document.hidden === true`!).
  - **Result:** Even if 100,000 people visit simultaneously during Friday Power Hour, Vercel/Cloudflare Edge absorbs 99.98% of reads—Supabase only sees **~12 queries per minute**!
- **Client-Side Diffing for Live Stickers:** When the 6-second poll returns a new `war_logs` item ID or increased `sticker_taps` count, the client automatically fires the floating sticker animations on those districts so the map feels 100% alive in real time.

### 5.3 Zero-DB-Bloat Static District Data (`src/data/districts-info.json`)
All 64 districts' cultural information lives in a static JSON file bundled at build time (zero DB reads, zero CMS maintenance, instant SEO).

#### Schema + 4 Complete Sample Entries (`src/data/districts-info.json`)
```json
[
  {
    "slug": "dhaka",
    "name_bn": "ঢাকা",
    "name_en": "Dhaka",
    "division_bn": "ঢাকা",
    "famous_foods": ["পুরান ঢাকার কাচ্চি বিরিয়ানি", "বাকরখানি", "হাজীর বিরিয়ানি", "বিউটি লাচ্ছি"],
    "tourist_spots": ["লালবাগ কেল্লা", "আহসান মঞ্জিল", "সদরঘাট", "জাতীয় সংসদ ভবন"],
    "regional_dialogue": "“মামা, জ্যামে বইসা আছি, ৫ মিনিটেই আইতাসি!”",
    "fun_facts": [
      "ঢাকাকে বলা হয় ‘মসজিদের শহর’ এবং বিশ্বের অন্যতম প্রধান রিকশা রাজধানী।",
      "৪০০ বছরের বেশি পুরোনো মুঘল ঐতিহ্যবাহী শহর, একসময় মসলিনের জন্য বিশ্বখ্যাত ছিল।",
      "পুরান ঢাকার চকবাজারের ইফতার বাজার বাংলাদেশের সবচেয়ে বড় ঐতিহ্যবাহী ফুড ফেস্টিভ্যাল।"
    ],
    "images": [
      { "url": "/images/districts/dhaka-1.webp", "caption": "আহসান মঞ্জিল, ঢাকা", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/dhaka-2.webp", "caption": "লালবাগ কেল্লা", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/dhaka-3.webp", "caption": "জাতীয় সংসদ ভবন", "credit": "Wikimedia Commons (CC BY-SA)" }
    ],
    "daily_quiz": {
      "question_bn": "ঢাকার ঐতিহাসিক লালবাগ কেল্লার নির্মাণকাজ কে শুরু করেছিলেন?",
      "options_bn": ["শায়েস্তা খান", "যুবরাজ মুহাম্মদ আজম", "নবাব সলিমুল্লাহ", "ইসলাম খান"],
      "correct_index": 1
    }
  },
  {
    "slug": "cumilla",
    "name_bn": "কুমিল্লা",
    "name_en": "Cumilla",
    "division_bn": "চট্টগ্রাম",
    "famous_foods": ["মাতৃভান্ডারের রসমালাই", "খাদি মিষ্টি", "রসকদম"],
    "tourist_spots": ["শালবন বিহার", "ময়নামতি ওয়ার সিমেট্রি", "ধর্মসাগর দীঘি", "লালমাই পাহাড়"],
    "regional_dialogue": "“আসল মাতৃভান্ডার ছাড়া বাকি সব রসমালাই নকল ভাই!”",
    "fun_facts": [
      "কুমিল্লার খাদি কাপড় এবং রসমালাই—দুটোই বাংলাদেশের জিআই (GI) স্বীকৃত ঐতিহ্য।",
      "অষ্টম শতাব্দীর প্রাচীন বৌদ্ধ বিহার ‘শালবন বিহার’ কুমিল্লার ময়নামতিতে অবস্থিত।",
      "কবি কাজী নজরুল ইসলাম তাঁর জীবনের গুরুত্বপূর্ণ সময় কুমিল্লায় কাটিয়েছেন।"
    ],
    "images": [
      { "url": "/images/districts/cumilla-1.webp", "caption": "শালবন বিহার, ময়নামতি", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/cumilla-2.webp", "caption": "ময়নামতি ওয়ার সিমেট্রি", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/cumilla-3.webp", "caption": "ধর্মসাগর দীঘি", "credit": "Wikimedia Commons (CC BY-SA)" }
    ],
    "daily_quiz": {
      "question_bn": "কুমিল্লার বিখ্যাত প্রাচীন বৌদ্ধ বিহারের নাম কী?",
      "options_bn": ["পাহাড়পুর বিহার", "মহাস্থানগড়", "শালবন বিহার", "কান্তজিউ মন্দির"],
      "correct_index": 2
    }
  },
  {
    "slug": "barishal",
    "name_bn": "বরিশাল",
    "name_en": "Barishal",
    "division_bn": "বরিশাল",
    "famous_foods": ["বরিশালের আমড়া", "কীর্তনখোলার ইলিশ", "গৌরনদীর দই", "মালভোগ কলা"],
    "tourist_spots": ["গুঠিয়া মসজিদ", "দুর্গাসাগর দীঘি", "ভাসমান পেয়ারা বাজার (ভীমরুলী)", "লাকুটিয়া জমিদার বাড়ি"],
    "regional_dialogue": "“মোরা বরিশাইল্যা, লঞ্চে না উঠলে ঘুম আইয়ে না!”",
    "fun_facts": [
      "অসংখ্য নদী ও খালের কারণে বরিশালকে বলা হয় ‘প্রাচ্যের ভেনিস’।",
      "ধান, নদী, খাল—এই তিনে বরিশাল প্রবাদটি সারাদেশে বিখ্যাত।",
      "বিখ্যাত কবি জীবনানন্দ দাশ এবং শেরে বাংলা এ. কে. ফজলুল হকের স্মৃতিবিজড়িত অঞ্চল।"
    ],
    "images": [
      { "url": "/images/districts/barishal-1.webp", "caption": "বাইতুল আমান (গুঠিয়া) মসজিদ", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/barishal-2.webp", "caption": "দুর্গাসাগর দীঘি", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/barishal-3.webp", "caption": "কীর্তনখোলা নদী ও লঞ্চ", "credit": "Wikimedia Commons (CC BY-SA)" }
    ],
    "daily_quiz": {
      "question_bn": "‘ধান, নদী, খাল—এই তিনে...’ প্রবাদটি কোন জেলার জন্য বিখ্যাত?",
      "options_bn": ["খুলনা", "বরিশাল", "চাঁদপুর", "পটুয়াখালী"],
      "correct_index": 1
    }
  },
  {
    "slug": "sylhet",
    "name_bn": "সিলেট",
    "name_en": "Sylhet",
    "division_bn": "সিলেট",
    "famous_foods": ["সাতরঙা চা", "সাতকড়া দিয়ে গরুর মাংস", "আখনী পোলাও", "কমলালেবু"],
    "tourist_spots": ["রাতারগুল সোয়াম্প ফরেস্ট", "জাফলং", "সাদা পাথর (ভোলাগঞ্জ)", "মালনীছড়া চা বাগান"],
    "regional_dialogue": "“কিতা খবর ভাই, চা খাইছইন নি?”",
    "fun_facts": [
      "উপমহাদেশের প্রথম বাণিজ্যিক চা বাগান ‘মালনীছড়া’ সিলেটে প্রতিষ্ঠিত হয়।",
      "সিলেটের রাতারগুল বাংলাদেশের একমাত্র মিঠাপানির জলাবন (Swamp Forest)।",
      "হযরত শাহজালাল (রহ.)-এর মাজার ও প্রবাসী কমিউনিটির জন্য সিলেট বিশেষ পরিচিত।"
    ],
    "images": [
      { "url": "/images/districts/sylhet-1.webp", "caption": "ভোলাগঞ্জ সাদা পাথর", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/sylhet-2.webp", "caption": "রাতারগুল সোয়াম্প ফরেস্ট", "credit": "Wikimedia Commons (CC BY-SA)" },
      { "url": "/images/districts/sylhet-3.webp", "caption": "সিলেটের চা বাগান", "credit": "Wikimedia Commons (CC BY-SA)" }
    ],
    "daily_quiz": {
      "question_bn": "উপমহাদেশের প্রথম বাণিজ্যিক চা বাগান কোনটি?",
      "options_bn": ["লাক্কাতুরা", "মালনীছড়া", "শ্রীমঙ্গল টি এস্টেট", "জাফলং টি গার্ডেন"],
      "correct_index": 1
    }
  }
]
```

- **Image Pipeline Instructions for Claude Code:**
  - Write a one-time Node script `scripts/fetch-district-images.ts` that queries the Wikimedia Commons API (`action=query&generator=search&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata`) for each of the 64 districts, downloads 3 CC-BY / Public Domain photos per district, converts them with `sharp` to `800×500` `WebP` (`quality: 75`, ~35 KB each = ~6.7 MB total for all 64 districts), saves them under `public/images/districts/`, and auto-populates credits in `districts-info.json`.
  - Include a clean fallback SVG gradient card if any image fails to load.

---

## 6. Complete Runnable Supabase SQL Schema, RLS & Atomic RPCs

Save as `supabase/migrations/001_init_jeladokhol.sql`:

```sql
-- ============================================================
-- জেলা দখল (JelaDokhol) — Production Postgres Schema + RLS + RPCs
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Weekly Rotating Seasons
CREATE TABLE seasons (
  id SERIAL PRIMARY KEY,
  week_number INT NOT NULL UNIQUE,
  theme_title_bn TEXT NOT NULL,
  theme_subtitle_bn TEXT,
  theme_icon TEXT DEFAULT '🏆',
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  winner_district_slug TEXT,
  winner_score INT DEFAULT 0,
  theme_partner_name TEXT,
  theme_partner_url TEXT,
  theme_partner_tagline TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Fixed 64 Rows per Active Season (Zero Bloat!)
CREATE TABLE district_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id INT NOT NULL REFERENCES seasons(id) ON DELETE CASCADE,
  district_slug TEXT NOT NULL,
  score INT NOT NULL DEFAULT 0,
  free_votes_count INT NOT NULL DEFAULT 0,
  sticker_taps_count INT NOT NULL DEFAULT 0,
  -- Featured Captain / Business Promo Slot (৳50+)
  captain_name TEXT,
  captain_page_url TEXT,
  captain_tagline TEXT,
  captain_avatar_url TEXT,
  captain_bid_bdt INT NOT NULL DEFAULT 0,
  captain_expires_at TIMESTAMPTZ,
  -- Active Rival Attack (৳15)
  active_attack_from_slug TEXT,
  active_attack_sticker TEXT,
  active_attack_tagline TEXT,
  active_attack_by TEXT,
  active_attack_expires_at TIMESTAMPTZ,
  -- Active Defense Shield (৳20)
  shield_expires_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(season_id, district_slug)
);

CREATE INDEX idx_district_scores_season_rank ON district_scores(season_id, score DESC);

-- 3. Paid Slogans, Attacks, Shields & Captain Logs (NO free text spam)
CREATE TABLE war_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id INT NOT NULL REFERENCES seasons(id) ON DELETE CASCADE,
  district_slug TEXT NOT NULL,
  attacker_district_slug TEXT,
  action_type TEXT NOT NULL CHECK (action_type IN ('boost', 'attack', 'shield', 'captain')),
  points_awarded INT NOT NULL DEFAULT 0,
  amount_bdt INT NOT NULL,
  sender_name TEXT NOT NULL,
  slogan TEXT CHECK (char_length(slogan) <= 80),
  page_url TEXT,
  sticker_id TEXT,
  report_count INT NOT NULL DEFAULT 0,
  is_hidden BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_war_logs_season_recent ON war_logs(season_id, created_at DESC) WHERE is_hidden = FALSE;
CREATE INDEX idx_war_logs_district_recent ON war_logs(season_id, district_slug, created_at DESC) WHERE is_hidden = FALSE;

-- 4. Payments (Supports Manual bKash TrxID + Gateway Webhook)
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_code TEXT NOT NULL UNIQUE,
  season_id INT NOT NULL REFERENCES seasons(id),
  district_slug TEXT NOT NULL,
  attacker_district_slug TEXT,
  action_type TEXT NOT NULL CHECK (action_type IN ('boost', 'attack', 'shield', 'captain')),
  amount_bdt INT NOT NULL,
  sender_name TEXT NOT NULL,
  slogan TEXT CHECK (char_length(slogan) <= 80),
  page_url TEXT,
  sticker_id TEXT,
  payment_mode TEXT NOT NULL CHECK (payment_mode IN ('manual_bkash', 'gateway')),
  trx_id TEXT UNIQUE,
  sender_last4 TEXT,
  status TEXT NOT NULL DEFAULT 'initiated'
    CHECK (status IN ('initiated', 'pending_verification', 'approved', 'rejected', 'expired')),
  war_log_id UUID REFERENCES war_logs(id),
  admin_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  verified_at TIMESTAMPTZ
);

CREATE INDEX idx_payments_status ON payments(status, created_at DESC);

-- 5. Daily Free Vote & Quiz Rate-Limit Ledger (1/day per Asia/Dhaka date)
CREATE TABLE daily_free_actions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  action_date DATE NOT NULL, -- Asia/Dhaka YYYY-MM-DD
  fingerprint_hash TEXT NOT NULL,
  action_kind TEXT NOT NULL CHECK (action_kind IN ('vote', 'quiz')),
  district_slug TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(action_date, fingerprint_hash, action_kind)
);

-- 6. Non-Greedy Public Sponsor Queue (৳1,000 / 3 Days)
CREATE TABLE sponsors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tier TEXT NOT NULL CHECK (tier IN ('footer_queue', 'weekly_theme_partner')),
  brand_name TEXT NOT NULL,
  tagline TEXT NOT NULL CHECK (char_length(tagline) <= 80),
  target_url TEXT NOT NULL,
  logo_url TEXT,
  amount_bdt INT NOT NULL DEFAULT 1000,
  contact_phone TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  queue_position INT,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('requested', 'queued', 'active', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sponsors_active ON sponsors(tier, status, starts_at);

-- 7. Moderation Reports (3 reports = auto-hide!)
CREATE TABLE war_log_reports (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  war_log_id UUID NOT NULL REFERENCES war_logs(id) ON DELETE CASCADE,
  reporter_hash TEXT NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(war_log_id, reporter_hash)
);

-- ============================================================
-- ROW LEVEL SECURITY (Public Read on Safe Views, Service Role Writes)
-- ============================================================
ALTER TABLE seasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE district_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE war_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_free_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE war_log_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read seasons" ON seasons FOR SELECT USING (true);
CREATE POLICY "Public read district_scores" ON district_scores FOR SELECT USING (true);
CREATE POLICY "Public read visible war_logs" ON war_logs FOR SELECT USING (is_hidden = FALSE);
CREATE POLICY "Public read active/queued sponsors" ON sponsors FOR SELECT USING (status IN ('queued', 'active', 'completed'));
-- payments, daily_free_actions, war_log_reports: server-side service_role only!

-- ============================================================
-- HELPER: Check Asia/Dhaka Power Hour (21:00 - 22:00 UTC+6)
-- ============================================================
CREATE OR REPLACE FUNCTION is_power_hour() RETURNS BOOLEAN AS $$
DECLARE
  dhaka_hour INT;
BEGIN
  dhaka_hour := EXTRACT(HOUR FROM (NOW() AT TIME ZONE 'Asia/Dhaka'));
  RETURN dhaka_hour = 21;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================
-- ATOMIC RPC 1: Record Free Vote (+1) or Daily Quiz (+2)
-- ============================================================
CREATE OR REPLACE FUNCTION record_free_action(
  p_season_id INT,
  p_district_slug TEXT,
  p_fingerprint_hash TEXT,
  p_action_kind TEXT -- 'vote' | 'quiz'
) RETURNS JSONB AS $$
DECLARE
  v_today DATE := (NOW() AT TIME ZONE 'Asia/Dhaka')::DATE;
  v_base_pts INT := CASE WHEN p_action_kind = 'quiz' THEN 2 ELSE 1 END;
  v_mult INT := CASE WHEN is_power_hour() THEN 2 ELSE 1 END;
  v_pts INT := v_base_pts * v_mult;
BEGIN
  INSERT INTO daily_free_actions (action_date, fingerprint_hash, action_kind, district_slug)
  VALUES (v_today, p_fingerprint_hash, p_action_kind, p_district_slug);

  UPDATE district_scores
  SET score = score + v_pts,
      free_votes_count = free_votes_count + CASE WHEN p_action_kind = 'vote' THEN 1 ELSE 0 END,
      updated_at = NOW()
  WHERE season_id = p_season_id AND district_slug = p_district_slug;

  RETURN jsonb_build_object('ok', true, 'points_awarded', v_pts, 'power_hour', v_mult = 2);
EXCEPTION WHEN unique_violation THEN
  RETURN jsonb_build_object('ok', false, 'error', 'already_claimed_today');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- ATOMIC RPC 2: Apply Approved Paid Action (Idempotent)
-- ============================================================
CREATE OR REPLACE FUNCTION apply_paid_action(p_payment_id UUID) RETURNS JSONB AS $$
DECLARE
  v_pay payments%ROWTYPE;
  v_mult INT := CASE WHEN is_power_hour() THEN 2 ELSE 1 END;
  v_pts INT := 0;
  v_log_id UUID;
BEGIN
  SELECT * INTO v_pay FROM payments WHERE id = p_payment_id FOR UPDATE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error', 'payment_not_found');
  END IF;
  IF v_pay.status = 'approved' THEN
    RETURN jsonb_build_object('ok', true, 'already_applied', true, 'war_log_id', v_pay.war_log_id);
  END IF;

  IF v_pay.action_type = 'boost' THEN
    v_pts := 20 * v_mult;
    UPDATE district_scores SET score = score + v_pts, updated_at = NOW()
    WHERE season_id = v_pay.season_id AND district_slug = v_pay.district_slug;

  ELSIF v_pay.action_type = 'attack' THEN
    -- Respect active Shield!
    IF EXISTS (
      SELECT 1 FROM district_scores
      WHERE season_id = v_pay.season_id AND district_slug = v_pay.district_slug
        AND shield_expires_at > NOW()
    ) THEN
      v_pts := 10 * v_mult; -- Fallback: award bonus points to attacker's home district if shielded
    ELSE
      UPDATE district_scores
      SET active_attack_from_slug = v_pay.attacker_district_slug,
          active_attack_sticker = COALESCE(v_pay.sticker_id, 'flag'),
          active_attack_tagline = v_pay.slogan,
          active_attack_by = v_pay.sender_name,
          active_attack_expires_at = NOW() + INTERVAL '15 minutes',
          updated_at = NOW()
      WHERE season_id = v_pay.season_id AND district_slug = v_pay.district_slug;
      v_pts := 10 * v_mult;
    END IF;
    IF v_pay.attacker_district_slug IS NOT NULL THEN
      UPDATE district_scores SET score = score + v_pts, updated_at = NOW()
      WHERE season_id = v_pay.season_id AND district_slug = v_pay.attacker_district_slug;
    END IF;

  ELSIF v_pay.action_type = 'shield' THEN
    v_pts := 25 * v_mult;
    UPDATE district_scores
    SET score = score + v_pts,
        active_attack_from_slug = NULL,
        active_attack_sticker = NULL,
        active_attack_tagline = NULL,
        active_attack_expires_at = NULL,
        shield_expires_at = NOW() + INTERVAL '15 minutes',
        updated_at = NOW()
    WHERE season_id = v_pay.season_id AND district_slug = v_pay.district_slug;

  ELSIF v_pay.action_type = 'captain' THEN
    v_pts := 60 * v_mult;
    UPDATE district_scores
    SET score = score + v_pts,
        captain_name = v_pay.sender_name,
        captain_page_url = v_pay.page_url,
        captain_tagline = v_pay.slogan,
        captain_bid_bdt = v_pay.amount_bdt,
        captain_expires_at = NOW() + INTERVAL '24 hours',
        updated_at = NOW()
    WHERE season_id = v_pay.season_id AND district_slug = v_pay.district_slug;
  END IF;

  INSERT INTO war_logs (
    season_id, district_slug, attacker_district_slug, action_type,
    points_awarded, amount_bdt, sender_name, slogan, page_url, sticker_id
  ) VALUES (
    v_pay.season_id, v_pay.district_slug, v_pay.attacker_district_slug, v_pay.action_type,
    v_pts, v_pay.amount_bdt, v_pay.sender_name, v_pay.slogan, v_pay.page_url, v_pay.sticker_id
  ) RETURNING id INTO v_log_id;

  UPDATE payments
  SET status = 'approved', war_log_id = v_log_id, verified_at = NOW()
  WHERE id = p_payment_id;

  RETURN jsonb_build_object('ok', true, 'points_awarded', v_pts, 'war_log_id', v_log_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- ATOMIC RPC 3: Report War Log (Auto-Hide at 3 Reports)
-- ============================================================
CREATE OR REPLACE FUNCTION report_war_log(
  p_war_log_id UUID,
  p_reporter_hash TEXT,
  p_reason TEXT DEFAULT 'inappropriate'
) RETURNS JSONB AS $$
DECLARE
  v_count INT;
BEGIN
  INSERT INTO war_log_reports (war_log_id, reporter_hash, reason)
  VALUES (p_war_log_id, p_reporter_hash, p_reason)
  ON CONFLICT DO NOTHING;

  SELECT COUNT(*) INTO v_count FROM war_log_reports WHERE war_log_id = p_war_log_id;

  UPDATE war_logs
  SET report_count = v_count,
      is_hidden = CASE WHEN v_count >= 3 THEN TRUE ELSE is_hidden END
  WHERE id = p_war_log_id;

  RETURN jsonb_build_object('ok', true, 'report_count', v_count, 'auto_hidden', v_count >= 3);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- ATOMIC RPC 4: Rotate Weekly Season (Called by Friday 10 PM Cron)
-- ============================================================
CREATE OR REPLACE FUNCTION rotate_weekly_season(
  p_next_theme_title_bn TEXT,
  p_next_theme_subtitle_bn TEXT,
  p_next_theme_icon TEXT,
  p_district_slugs TEXT[]
) RETURNS JSONB AS $$
DECLARE
  v_old_season seasons%ROWTYPE;
  v_winner RECORD;
  v_new_season_id INT;
  v_slug TEXT;
BEGIN
  SELECT * INTO v_old_season FROM seasons WHERE is_active = TRUE LIMIT 1;

  IF FOUND THEN
    SELECT district_slug, score INTO v_winner
    FROM district_scores
    WHERE season_id = v_old_season.id
    ORDER BY score DESC LIMIT 1;

    UPDATE seasons
    SET is_active = FALSE,
        winner_district_slug = v_winner.district_slug,
        winner_score = COALESCE(v_winner.score, 0)
    WHERE id = v_old_season.id;
  END IF;

  INSERT INTO seasons (week_number, theme_title_bn, theme_subtitle_bn, theme_icon, starts_at, ends_at, is_active)
  VALUES (
    COALESCE(v_old_season.week_number, 0) + 1,
    p_next_theme_title_bn,
    p_next_theme_subtitle_bn,
    p_next_theme_icon,
    NOW(),
    NOW() + INTERVAL '7 days',
    TRUE
  ) RETURNING id INTO v_new_season_id;

  FOREACH v_slug IN ARRAY p_district_slugs LOOP
    INSERT INTO district_scores (season_id, district_slug) VALUES (v_new_season_id, v_slug);
  END LOOP;

  RETURN jsonb_build_object('ok', true, 'new_season_id', v_new_season_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 6.1 Profanity, URL Safety & Moderation Rules (`src/lib/moderation.ts`)
- **Bangla + Banglish Profanity Regex Filter:** Blocks common Bangla/Banglish slurs, political hate keywords, and gambling/betting spam (`1xbet`, `melbet`, `baji`, etc.) before creating a payment order.
- **URL Validation for Captain Page Links:** Must start with `https://`, blocks URL shorteners used for phishing, enforces `rel="noopener noreferrer nofollow"`, and displays a clean domain chip.
- **3-Report Auto-Hide:** Any slogan/attack reaching 3 unique reports auto-hides via `report_war_log` RPC without waking AR Tanveer.

---

## 7. Mobile-Friendly Admin Panel (`/admin`)

Protected by `ADMIN_PIN` / `ADMIN_SECRET` HTTP-only signed cookie (zero Supabase Auth overhead):
1. **💰 Pending bKash Queue (Default Tab):**
   - Cards showing Amount (`৳১০ / ৳১৫ / ৳২০ / ৳৫০`), District, Action Type, **TrxID**, **Last 4 Digits**, Slogan, and Page URL.
   - Big thumb-friendly **`✅ Approve`** and **`❌ Reject`** buttons (optimistic UI removal).
2. **📢 Sponsor Queue Manager:**
   - View active & queued `৳১,০০০ / ৩ দিন` Footer Sponsors + `৳২,৫০০+` Weekly Theme Partner.
   - 1-click **"Add / Schedule Sponsor"** form that auto-calculates the next free 3-day window.
3. **🏆 Season & Theme Controller:**
   - View current week countdown, edit next Friday's auto-rotate theme, or trigger manual season rotation.
4. **🛡️ Moderation Tab:**
   - Review auto-hidden or reported `war_logs` with 1-tap Permanent Hide / Restore.

---

## 8. Folder Structure & Environment Variables

### 8.1 Recommended Next.js 15 App Router Tree
```text
jeladokhol/
├── public/
│   ├── images/
│   │   ├── bkash-qr.png                 # AR Tanveer's bKash Send Money / PRA QR
│   │   └── districts/                   # 64 districts x 3 optimized WebP images
│   ├── icons/                           # PWA 192x192, 512x512 maskable icons
│   └── manifest.json
├── scripts/
│   ├── fetch-district-images.ts         # Wikimedia Commons CC-BY -> WebP pipeline
│   └── seed-season-1.ts                 # Seeds Week 1 + all 64 district_scores rows
├── supabase/
│   └── migrations/
│       └── 001_init_jeladokhol.sql
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Hind Siliguri + Inter, metadata, PWA setup
│   │   ├── page.tsx                     # Main Interactive Map + Live Leaderboard
│   │   ├── d/[slug]/page.tsx            # SEO District Passport + Direct Battle Deep-Link
│   │   ├── hall-of-fame/page.tsx        # Past Weekly Champions & Top Sponsors
│   │   ├── admin/page.tsx               # PIN-protected Mobile Admin Panel
│   │   └── api/
│   │       ├── map-state/route.ts       # Edge-cached (s-maxage=5) full game state
│   │       ├── vote/route.ts            # Free +1 vote & +2 quiz endpoint
│   │       ├── sticker-tap/route.ts     # Lightweight free sticker counter increment
│   │       ├── report/route.ts          # 3-report auto-hide endpoint
│   │       ├── payments/
│   │       │   ├── create/route.ts      # Creates initiated payment + returns ref_code
│   │       │   ├── submit-trx/route.ts  # Submits TrxID + triggers Telegram alert
│   │       │   └── [id]/status/route.ts # Polled every 3s by checkout modal
│   │       ├── webhooks/
│   │       │   ├── sms-match/route.ts   # Optional Android SMS forwarder auto-approve
│   │       │   └── payment-gateway/route.ts # Mode B gateway webhook
│   │       ├── cron/rotate-season/route.ts  # Vercel Cron (Fridays 16:00 UTC = 10 PM BD)
│   │       ├── sponsors/route.ts        # Public queue GET + booking request POST
│   │       ├── admin/[...action]/route.ts   # Admin approve/reject/sponsor/theme APIs
│   │       └── og/district/[slug]/route.tsx # Dynamic 1200x630 Bangla OG Image
│   ├── components/
│   │   ├── map/
│   │   │   ├── BangladeshMap.tsx        # 64-district SVG paths + heat colors + flags/shields
│   │   │   ├── FloatingStickers.tsx     # 60fps capped Framer Motion sticker particles
│   │   │   └── MapTooltip.tsx           # Desktop hover card
│   │   ├── battle/
│   │   │   ├── DistrictDrawer.tsx       # 2-Tab (⚔️ যুদ্ধ | 📍 জেলা পরিচিতি) Sheet/Drawer
│   │   │   ├── LiveWarTicker.tsx        # Auto-scrolling top/side live feed
│   │   │   ├── Leaderboard.tsx          # Top 5 mobile / Full 64 desktop
│   │   │   ├── PowerHourBanner.tsx      # 9–10 PM Asia/Dhaka glowing banner
│   │   │   └── DistrictQuizCard.tsx     # Daily +2 free points mini-quiz
│   │   ├── payments/
│   │   │   └── BkashCheckoutModal.tsx   # Mode A (TrxID + QR) & Mode B (Gateway)
│   │   ├── sponsors/
│   │   │   ├── FooterSponsorBanner.tsx  # Clean bottom sponsor strip
│   │   │   └── SponsorQueueModal.tsx    # Transparent ৳1,000 queue + ৳2,500+ Theme Partner
│   │   └── share-cards/
│   │       ├── ShareCardModal.tsx       # 9:16 & 1:1 toggle + html-to-image download/share
│   │       ├── SosCardTemplate.tsx
│   │       ├── AttackPosterTemplate.tsx
│   │       ├── CaptainCertTemplate.tsx
│   │       └── ChampionCardTemplate.tsx
│   ├── data/
│   │   ├── districts-info.json          # All 64 districts static cultural data + quiz
│   │   ├── district-centroids.ts        # SVG (cx, cy) coordinates for 64 districts
│   │   ├── stickers.ts                  # 10 Bangladeshi cultural stickers
│   │   └── weekly-themes.ts             # Pre-configured 8-week rotating theme schedule
│   └── lib/
│       ├── supabase/server.ts           # Service-role & anon clients
│       ├── payments/adapter.ts          # Dual-mode PaymentAdapter interface
│       ├── moderation.ts                # Bangla/Banglish profanity + URL validator
│       ├── fingerprint.ts               # Privacy-safe daily rate-limit hash
│       └── telegram.ts                  # Instant payment & sponsor alert helper
└── vercel.json                          # Friday 10 PM BD cron schedule
```

### 8.2 `.env.example`
```bash
# App
NEXT_PUBLIC_APP_URL=https://jeladokhol.com
NEXT_PUBLIC_APP_NAME="জেলা দখল"

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Dual-Mode Payments ('manual_bkash' | 'gateway')
PAYMENT_MODE=manual_bkash
NEXT_PUBLIC_PAYMENT_MODE=manual_bkash
NEXT_PUBLIC_BKASH_NUMBER=01XXXXXXXXX
NEXT_PUBLIC_BKASH_ACCOUNT_TYPE=Send Money # Change to 'Payment (PRA)' once PRA is active
NEXT_PUBLIC_WHATSAPP_SPONSOR_NUMBER=8801XXXXXXXXX

# Optional Mode A Auto-Match (Android SMS Forwarder)
SMS_WEBHOOK_SECRET=replace-with-strong-random-hex

# Optional Mode B Gateway (1-Env-Var Upgrade later)
GATEWAY_PROVIDER=uddoktapay
GATEWAY_API_KEY=
GATEWAY_BASE_URL=

# Admin & Notifications
ADMIN_PIN=202699
ADMIN_COOKIE_SECRET=replace-with-32-char-random-secret
CRON_SECRET=replace-with-cron-secret
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

---

## 9. Copy-Paste Claude Code Phase 0–3 Execution Prompts

Drop this file into your fresh repo root as `CLAUDE_PLAN.md` and run these 4 prompts sequentially in Claude Code:

### Phase 0 — Scaffold, Database & 64-District Static Data (2–3 Hours)
> **Prompt to Claude Code:**  
> `Read CLAUDE_PLAN.md completely. Execute Phase 0: Initialize a Next.js 15 (App Router, TypeScript, Tailwind CSS v4) PWA project with shadcn/ui, Framer Motion, lucide-react, html-to-image, and @serwist/next. Configure Hind Siliguri + Inter fonts in layout.tsx. Create supabase/migrations/001_init_jeladokhol.sql exactly as specified in Section 6, plus .env.example and vercel.json (with Friday 16:00 UTC cron for /api/cron/rotate-season). Create src/data/stickers.ts, src/data/weekly-themes.ts, and generate the complete 64-district src/data/districts-info.json following the exact schema in Section 5.3 with authentic Bangladeshi foods, tourist spots, humorous regional dialogues, 3 fun facts, and 1 multiple-choice quiz per district. Also create scripts/seed-season-1.ts and scripts/fetch-district-images.ts.`

### Phase 1 — Interactive 64-District SVG Map, 2-Tab Drawer & Free Loop (4–5 Hours)
> **Prompt to Claude Code:**  
> `Execute Phase 1 from CLAUDE_PLAN.md: Fetch/integrate the open-source 64-district Bangladesh SVG map paths (matching arifulsunny/Selectable-BD-Map slugs to src/data/districts-info.json) into src/components/map/BangladeshMap.tsx with smooth mobile pinch-zoom/pan, desktop hover tooltips, heat-map score coloring, active attack 🚩 pins, cyan 🛡️ shield rings, and src/components/map/FloatingStickers.tsx (capped at 18 particles). Build GET /api/map-state with Cache-Control: public, s-maxage=5, stale-while-revalidate=15, POST /api/vote (free +1 vote and +2 quiz), POST /api/sticker-tap, and POST /api/report. Build the Mobile-First + Desktop Split-Screen home page with PowerHourBanner, LiveWarTicker, Leaderboard, DistrictDrawer (strictly 2 tabs: ⚔️ যুদ্ধ and 📍 জেলা পরিচিতি), and the SEO page /d/[slug].`

### Phase 2 — Dual-Mode bKash Payments, Non-Greedy Sponsor Queue & /admin (4–5 Hours)
> **Prompt to Claude Code:**  
> `Execute Phase 2 from CLAUDE_PLAN.md: Build src/lib/moderation.ts (Bangla/Banglish profanity + URL validator), src/lib/telegram.ts, and src/lib/payments/adapter.ts supporting PAYMENT_MODE=manual_bkash and PAYMENT_MODE=gateway. Implement /api/payments/create, /api/payments/submit-trx, /api/payments/[id]/status, /api/webhooks/sms-match, and /api/webhooks/payment-gateway. Build BkashCheckoutModal.tsx with 1-tap copy bKash number, QR display, TrxID + Last4 submission, and 3-second approval polling with celebration state. Build FooterSponsorBanner.tsx and SponsorQueueModal.tsx showing the live public ৳1,000/3-day queue + separate ৳2,500+ Weekly Theme Partner request flow. Build the PIN-protected mobile-friendly /admin panel (1-tap Approve/Reject bKash queue, Sponsor Queue calendar manager, Season Theme switcher, Moderation tab) and /hall-of-fame.`

### Phase 3 — 4 Watermarked Share Cards, Dynamic OG & Production QA (3–4 Hours)
> **Prompt to Claude Code:**  
> `Execute Phase 3 from CLAUDE_PLAN.md: Build all 4 watermarked PNG Share Card templates (SosCardTemplate, AttackPosterTemplate, CaptainCertTemplate, ChampionCardTemplate) inside ShareCardModal.tsx with 9:16 Story & 1:1 Feed toggle, 2x html-to-image export, Web Share API support, and bold jeladokhol.com watermark footer. Build /api/og/district/[slug]/route.tsx using next/og with Hind Siliguri font for live Facebook/Messenger link previews. Run TypeScript check, Next.js production build, Lighthouse mobile check, and verify all 64 district slugs match across SVG paths, districts-info.json, and seed-season-1.ts.`

---

## 10. Deployment Checklist & 48-Hour Viral Launch Playbook

### 10.1 Go-Live Checklist (Total Launch Cost: ~৳1,500 Domain Only)
- [ ] Buy memorable Bangla domain (`jeladokhol.com` or `64jelarjuddho.com`) and point DNS via Cloudflare Free.
- [ ] Create Supabase project → run `001_init_jeladokhol.sql` → run `scripts/seed-season-1.ts`.
- [ ] Run `scripts/fetch-district-images.ts` and verify all 64 districts have WebP images in `public/images/districts/`.
- [ ] Upload your bKash QR to `public/images/bkash-qr.png` and set up free Telegram Bot alerts (`@BotFather`).
- [ ] Deploy to Vercel, configure all `.env` keys, and verify `GET /api/map-state` returns `Cache-Control: public, s-maxage=5, stale-while-revalidate=15`.
- [ ] **Before big Facebook push:** Apply for free **bKash Personal Retail Account (PRA)** at [account.bkash.com](https://account.bkash.com/) on a dedicated SIM so users pay `৳০` fee and your personal bKash stays 100% safe.

### 10.2 48-Hour Viral Launch Playbook (Zero-to-10K Users)
1. **Hour 0–2 (Seed the Fire):** Have 10–15 friends vote for 5 rival districts (Noakhali, Barishal, Cumilla, Sylhet, Dhaka) so the leaderboard is neck-and-neck (`#1` vs `#2` separated by only 15–30 points) and plant 2 funny `🚩` attacks so the map looks alive immediately.
2. **Hour 2–12 (District Facebook Group Seeding — Organic):**
   - Generate the free **SOS Alert Card** for 10 major districts (e.g., *“জরুরি! বরিশাল এখন #২ নম্বরে — নোয়াখালীর চেয়ে মাত্র ১৮ পয়েন্ট পিছিয়ে!”*).
   - Post naturally in large district Facebook groups (*“আমরা বরিশালবাসী”*, *“কুমিল্লাবাসী”*, *“সিলেটবাসী”*, *“বৃহত্তর নোয়াখালী”*, *“চট্টগ্রামবাসী”*) with a playful caption: *“ভাইরে, এই ওয়েবসাইটে ৬৪ জেলার লাইভ খাবার যুদ্ধ চলতেছে—আমাদের জেলা তো পিছিয়ে পড়েছে! ফ্রি ভোট দিয়ে উপরে তুলেন 😂”*.
3. **Hour 12–48 (৳500–৳1,000 Micro-Budget FB Reels Test):**
   - **15-Second Reels Hook (Screen Recording of Live Map + Sticker Rain):**
     - *Visual:* Screen recording tapping Cumilla → floating `🍮 রসমালাই` stickers → planting a `🚩` flag on a rival district → SOS card popping up.
     - *Voiceover/Caption:* *“৬৪ জেলার লাইভ যুদ্ধ শুরু হয়ে গেছে! 🗺️🔥 এই সপ্তাহের থিম: সেরা খাবারের জেলা কোনটা? আপনার জেলা এখন কত নম্বরে—এখনই ফ্রি ভোট দিয়ে দেখে নিন!”*
4. **Sponsor Pitch (Day 3 Onward):**
   - Once traffic crosses 5,000+ daily visits, DM 15–20 local F-commerce food/clothing/travel pages (*“রসমালাই / বগুড়ার দই / কক্সবাজার ট্যুর / লোকাল ক্লথিং পেজ”*) with a screenshot of their district's live views: *“আপনার জেলার পেজে এখন হাজার হাজার মানুষ ঢুকছে—মাত্র ৳৫০-এ জেলার ক্যাপ্টেন হয়ে পেজ লিংক পিন করুন, অথবা ৳১,০০০-এ ৩ দিনের মেইন স্পন্সর স্লট বুক করুন!”*
