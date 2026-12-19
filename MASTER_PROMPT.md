# MASTER PROMPT — Nature & Wildlife Tour Website (Rakwana, Sri Lanka)

> Copy everything below this line into your AI website builder / developer brief.
> Anything written as `[ ___ ]` is a placeholder to fill in later. Do NOT invent values for placeholders — render them as clearly marked "Coming soon" / editable fields.

---

## 0. ROLE & GOAL

You are a senior web designer and full-stack developer specialising in eco-tourism and wildlife travel websites. Build a complete, modern, fast, mobile-first website for a small team of Sri Lankan naturalists who run guided nature, wildlife, hiking, herping, waterfall and diving tours.

The home base is **Rakwana** (Ratnapura District, Sabaragamuwa Province), on the edge of the Sinharaja rainforest and the Rakwana Hills. The company also guides trips across the whole of Sri Lanka, because most visitors travel to several regions in one trip.

The website must:
1. Feel **natural, calm and earthy** — like walking into a misty rainforest at dawn.
2. Show real naturalist expertise and trust (local knowledge, ethics, safety, permits).
3. Turn visitors into enquiries/bookings.
4. **Sell Sri Lanka as a year-round wildlife destination**, so bookings are spread across the year rather than only the December–March peak.

Do not invent facts, prices, licence numbers, reviews or testimonials. Use placeholders where data is missing. Never fabricate customer reviews.

---

## 1. BRAND BASICS (fill in later)

| Item | Value |
|---|---|
| Business name | `[ ___ ]` |
| Tagline | `[ ___ ]` (suggestions: "Guided by Naturalists. Rooted in Rakwana." / "Where the Rainforest Meets the Wild") |
| Logo | `[ ___ ]` (if missing, create a simple placeholder wordmark with a leaf/frog/mountain line icon) |
| Founded | `[ ___ ]` |
| SLTDA / tourism registration no. | `[ ___ ]` |
| Phone | `[ ___ ]` |
| WhatsApp | `[ ___ ]` |
| Email | `[ ___ ]` |
| Physical address | `[ ___ ]`, Rakwana, Sri Lanka |
| Google Maps location | `[ ___ ]` |
| Social links | Facebook `[ ___ ]` · Instagram `[ ___ ]` · YouTube `[ ___ ]` · TikTok `[ ___ ]` · TripAdvisor `[ ___ ]` |
| Domain | `[ ___ ]` |
| Languages offered on site | English (default) + `[ ___ ]` (suggested later: German, French, Chinese, Hindi) |
| Currency display | USD (default), LKR, EUR `[ confirm ]` |

---

## 2. DESIGN DIRECTION — "NATURAL VIBE"

**Mood:** misty mountains, wet rainforest leaves, tea-estate ridges, river stones, night-time frog chorus. Calm, quiet, premium, authentic. Not a loud "safari adventure" template.

**Colour palette (earthy):**
- Deep forest green `#1F3B2D` (primary)
- Moss green `#5E7F4F`
- Mist / fog grey-white `#EEF1EC` (backgrounds)
- Bark brown `#5A4632`
- River-stone grey `#8A8F87`
- Accent: sunrise amber `#D99A3E` (buttons/CTAs only, used sparingly)
- Optional night mode accent: firefly yellow-green `#C9E265` for herping/night-walk sections

**Typography:**
- Headings: an elegant serif with character (e.g., Fraunces, Cormorant, or Playfair Display)
- Body: a clean, highly readable sans-serif (e.g., Inter, Source Sans 3, or Nunito Sans)

**Visual language:**
- Full-bleed, photography-led sections (real photos from the team — use placeholder images until provided, labelled "Replace with team photo").
- Organic shapes: soft leaf-edge dividers, topographic contour-line patterns, subtle paper/grain texture.
- Hand-drawn style line icons (frog, bird, leaf, waterfall, mountain, footprint, elephant, wave, binoculars).
- Gentle motion only: slow mist drift on the hero, fade-in on scroll, leaf parallax. Respect `prefers-reduced-motion`.
- Optional ambient sound toggle (rainforest/birdsong), **off by default**.
- Generous whitespace, rounded corners, soft shadows. No neon, no aggressive pop-ups.

**Accessibility & performance:** WCAG 2.1 AA contrast, alt text for all images, keyboard navigation, lazy-loaded optimised images (WebP/AVIF), Lighthouse score target 90+ on mobile.

---

## 3. SITE MAP

```
Home
├── Experiences (activity categories)
│   ├── Wildlife Experiences
│   ├── Hiking & Trekking
│   ├── Waterfall Hunting
│   ├── Rainforest Explorer (Sinharaja Gateways)
│   ├── Mountains & Viewpoints
│   ├── Caves & Adventure
│   ├── Photography & Macro Tours
│   ├── Village & Tea Life
│   ├── Diving & Marine (all-island)
│   └── Education & Conservation
├── Destinations
│   ├── Rakwana & Sinharaja (home region)  ← featured
│   └── All-Island Destinations
├── Tours & Packages (day trips, multi-day, all-island)
├── Wildlife Calendar (year-round "When to Go")  ← key page
├── Species Guide (field guide)
├── Our Naturalists (Team)
├── Plan Your Trip (practical info, FAQs, permits, safety)
├── Journal / Blog
├── Reviews  (empty state until real reviews exist)
├── About Us & Responsible Travel
└── Contact / Enquire / Book
```

---

## 4. HOME PAGE SECTIONS (in order)

1. **Hero** — full-screen video or photo of misty Rakwana hills / Sinharaja canopy. Headline: `[ ___ ]` (suggestion: "Explore Sri Lanka's Wild Heart with Local Naturalists"). Two CTAs: "Explore Experiences" and "Plan My Trip".
2. **Why Rakwana** — 3–4 short cards:
   - The Rakwana Hills: one of Sri Lanka's three main mountain regions (with the Central Highlands and Knuckles).
   - Morningside & Handapan Ella Plains: a BirdLife Important Bird Area (LK047).
   - A herping hotspot: endemic frogs, horned lizards and geckos found nowhere else.
   - Hidden waterfalls and quiet forest trails, away from the tourist crowds.
3. **Experience categories** — icon grid linking to the 10 categories.
4. **Featured tours** — 3–6 tour cards (pulled from the tours database).
5. **"Sri Lanka Has No Off-Season"** — teaser of the Wildlife Calendar with a 12-month strip; clicking a month shows what is best then.
6. **Meet the Naturalists** — 4 team cards.
7. **All-island destinations** — interactive map preview.
8. **Responsible travel promise** — no handling of wildlife, permits respected, leave no trace, local community benefit.
9. **Reviews** — show an empty state ("Our first reviews are coming soon") until real reviews are added. Optional TripAdvisor/Google widget `[ ___ ]`.
10. **Journal highlights** — latest 3 blog posts.
11. **Enquiry CTA band** + newsletter sign-up ("Seasonal wildlife updates").
12. **Footer** — contact, WhatsApp, socials, registration number `[ ___ ]`, quick links, policies.

---

## 5. EXPERIENCE CATEGORIES & CONTENT

Each activity is a structured content item (see Section 11 data model) with filters/tags.

### 5.1 Wildlife Experiences (flagship)
- **Herping night walks** — Morningside & Sooriyakanda (endemic frogs incl. shrub frogs, Rakwana whipping frog, horned lizards, pit vipers). Strict no-handling, no-collecting rule.
- **Endemic birding** — Morningside at dawn, Sinharaja Kudawa, Kurulugala.
- **Butterflies & insects** — Kurulugala, Sinharaja.
- **Bat cave expedition** — Waulpane Cave ("cave of bats", large bat colony, underground river walk).
- **Elephant safari** — Udawalawe National Park + Elephant Transit Home.
- **Mammal tracking** — langurs, giant squirrels, mouse deer, signs of leopard.

### 5.2 Hiking & Trekking (grouped by difficulty)
- Easy: Pitadeniya trail, Lankagama waterfall walk
- Moderate: Mulawella trail, Sooriyakanda forest trails
- Hard: Gongala, Sinhagala
- Expedition (permit required): Handapan Ella plains — Forest Department approval needed

### 5.3 Waterfall Hunting
- Rakwana circuit: Handapan Ella, Dalveen Falls, Upper Galdola Ella, Ereporu Ganga Falls
- Lankagama: several waterfalls within a short walk
- Pitadeniya: Kekuna Ella, Pathan Oya Ella
- Kalthota Duwili Ella (dry-zone edge)

### 5.4 Rainforest Explorer — Sinharaja Gateways
One sub-page per entrance with "best for" tags: **Morningside** (cloud forest, birds, herps — closest to Rakwana), **Kudawa** (classic trails, endemic bird flocks), **Pitadeniya** (waterfalls, hanging bridge), **Kurulugala** (birds & butterflies), **Lankagama** (waterfalls).

### 5.5 Mountains & Viewpoints
Gongala (15th highest peak in Sri Lanka; summit area restricted — permission needed), Bulutota Pass, tea-estate ridge sunrises, Kudumiriya & Delgoda forests `[ verify access ]`.

### 5.6 Caves & Adventure
Waulpane river cave, stream walking, safe natural pools `[ list to confirm ]`.

### 5.7 Photography & Macro Tours
Night macro (frogs, lizards, insects), misty landscapes, bird photography.

### 5.8 Village & Tea Life
Tea-estate walks, village home-cooked meals, folklore (e.g., the legend of hidden treasure at Handapan Ella).

### 5.9 Diving & Marine (all-island) — led by Ayumi Wikramasinghe
- West & south-west coast season (approx. October/November – April): Hikkaduwa, Unawatuna, Mirissa, Colombo reefs & wrecks.
- East / north-east coast season (approx. April/May – October): Trincomalee, Pigeon Island National Park, Batticaloa wrecks `[ confirm ]`.
- Optional add-ons: whale & dolphin watching, snorkelling for non-divers.
- Fields to fill: dive partner centre(s) `[ ___ ]`, certifications required `[ ___ ]`, PADI/SSI details `[ ___ ]`, prices `[ ___ ]`.

### 5.10 Education & Conservation
University/student field trips, research support, citizen-science species logging, school groups, volunteer days `[ ___ ]`.

---

## 6. DESTINATIONS

### 6.1 Home Region — Rakwana & Surroundings (featured, rich content)
Group into 4 zones on an interactive map:
- **Zone A – Rakwana Hills / Eastern Sinharaja:** Morningside, Sooriyakanda, Handapan Ella Falls & plains, Dalveen Falls, Upper Galdola Ella, Ereporu Ganga Falls, Kudumiriya Forest, Delgoda Forest, Bulutota Pass.
- **Zone B – Sinharaja North-West (Kudawa):** Sinhagala Trail, Mulawella Trail.
- **Zone C – Southern Sinharaja / Deniyaya:** Gongala, Pitadeniya, Kurulugala, Lankagama.
- **Zone D – Dry zone east/south:** Udawalawe National Park, Elephant Transit Home, Waulpane Cave, Kalthota Duwili Ella, Bambarabotuwa Forest Reserve.

Each place card: photo, short description, distance/drive time from Rakwana `[ ___ ]`, best season, difficulty, permit needed (yes/no), wildlife highlights, linked tours.

### 6.2 All-Island Destinations
Each destination page: overview, best months, wildlife highlights, which naturalist leads it, linked tours, map pin. Fill descriptions carefully and flag anything unverified with `[ verify ]`.

| Destination | Type | Highlights (to expand) | Best months |
|---|---|---|---|
| Kithulgala | Lowland rainforest, river | Birding, river adventure, forest walks | `[ ___ ]` |
| Horton Plains | Cloud forest & grassland plateau | World's End, endemic highland species | `[ ___ ]` |
| Yala | Dry-zone national park | Leopard, sloth bear, elephant, birds | Feb–Jul strong; check closure notices (Blocks 1 & 2 can close in dry Sept–Oct) |
| Wilpattu | Largest national park, "villu" lakes | Leopard, sloth bear, quieter safaris | Feb–Oct; sloth bear May–Jul (palu fruit) |
| Wasgamuwa | Dry-zone park | Elephants, sloth bear, birds | `[ ___ ]` |
| Sigiriya (+ Minneriya/Kaudulla) | Cultural + wildlife | Rock fortress, elephant "Gathering" | Gathering approx. Jun/Jul–Sep |
| Mannar | Coastal wetlands | Migratory birds, flamingos `[ verify ]` | `[ ___ ]` |
| Riverston | Knuckles western flank | Short hikes, viewpoints, montane forest | `[ ___ ]` |
| Knuckles | Mountain range (UNESCO area) | Multi-day treks, endemic herps & birds | `[ ___ ]` |
| Runakanda (Morapitiya-Runakanda) | Lowland rainforest | Birding, herping, quiet forest | `[ ___ ]` |
| Diving coasts | Marine | See Section 5.9 | Split season by coast |

---

## 7. OUR NATURALISTS (TEAM PAGE)

Layout: warm portrait cards (photo, name, role, specialities tags, languages, short bio, "Tours led by …" link, optional "favourite species" fun fact). Clicking a card opens a full profile.

| Name | Role / Speciality | Photo | Bio | Languages | Certifications / experience | Favourite species |
|---|---|---|---|---|---|---|
| **Uvin Pitigala** | Naturalist — `[ speciality ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` |
| **Janith Madushan** | Naturalist — `[ speciality ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` |
| **Waruni Thisera** | Naturalist — `[ speciality ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` |
| **Ayumi Wikramasinghe** | Naturalist — **Diving & Marine specialist** | `[ ___ ]` | `[ ___ ]` | `[ ___ ]` | Dive certification level `[ ___ ]` | `[ ___ ]` |

Also add: founder / owner section `[ name & story ___ ]`, and a "Local hiking partner in Rakwana" profile `[ name ___ ]` (experienced local hiker). Team page intro text: `[ ___ ]`. Make it easy to add more team members later.

---

## 8. "SRI LANKA HAS NO OFF-SEASON" — YEAR-ROUND STRATEGY (BUILD INTO THE SITE)

### 8.1 Why this matters (internal context — do not show as-is)
Most international arrivals come December–March; May–June and parts of the monsoon period are quieter. Because Sri Lanka has two monsoons, **some region is always in season**. The website must actively sell the quieter months as *prime wildlife windows*, not "discount off-season".

### 8.2 Website features to build for this

**A. Interactive Wildlife Calendar page (key feature)**
- 12-month interactive strip/wheel. Selecting a month shows: best regions, best wildlife events, weather by region (south-west / hill country / dry zone / east coast), recommended tours, and a "Book this month" CTA.
- Seed content (editable in CMS; mark items `[ verify ]` where needed):
  - **Dec–Apr:** West & south coast diving and whale watching; hill country hikes (Horton Plains, Knuckles); Sinharaja's drier, more comfortable trails; Yala & Wilpattu leopards (Feb–Apr strong); migratory birds.
  - **May–Jul:** Sloth bear season in Wilpattu, Yala & Wasgamuwa (palu fruit); leopard still good in June with fewer crowds; east coast diving begins (Trincomalee, Pigeon Island); **"Frog Season" in Rakwana & Sinharaja** — the monsoon rains bring the rainforest alive with breeding frogs (herping & macro photography peak); waterfalls at full power.
  - **Jul–Sep:** The Elephant Gathering at Minneriya/Kaudulla; east coast diving & whale/dolphin watching at Trincomalee; cultural festival season `[ add Esala Perahera dates each year ]`; Udawalawe elephants year-round.
  - **Oct–Nov:** Shoulder season — migratory birds arrive; post-monsoon waterfalls; quieter parks; dive seasons switch coasts.
- Every month must show at least 3 strong reasons to visit.

**B. "Green Season" / "Prime Wildlife Windows" collections**
Named, themed tour collections that only run in quieter months, sold for what's special (not as discounts):
- "Rainforest Frog Season" (May–Sep) — night herping in Morningside/Sooriyakanda
- "Bears & Leopards" (May–Jul) — Wilpattu + Yala
- "The Gathering" (Jul–Sep) — Minneriya/Kaudulla + Sigiriya
- "East Coast Blue" (May–Oct) — diving with Ayumi + Trincomalee
- "Waterfalls at Full Power" (monsoon months) — Rakwana circuit & Lankagama
- "Birds on the Move" (Oct–Nov)

**C. Smart, value-based offers (CMS-controlled)**
- Value-adds instead of deep discounts (e.g., free night walk, free extra naturalist hour, free photo editing session) `[ define ___ ]`
- Early-bird booking incentive `[ ___ ]`
- Flexible date change policy for monsoon weather `[ ___ ]`
- Group / family / long-stay rates `[ ___ ]`

**D. Target audiences whose holidays fall in quieter months (landing pages + SEO)**
- Visitors from India, China, Southeast Asia, Middle East and Australia whose school/summer holiday periods differ from Europe's winter peak.
- European summer-holiday families (July–August).
- Specialist travellers who *prefer* the green season: herpetologists, macro photographers, birders, divers.
- University field courses, research groups and school trips (semester-based timing).
- Resident expats and local Sri Lankan nature lovers (weekend & long-weekend trips; local pricing in LKR `[ ___ ]`).
- Corporate team retreats / small incentive groups `[ optional ]`.

**E. Content & marketing engine (built into the site)**
- Blog/Journal with monthly "What's happening in the wild this month" posts.
- Newsletter sign-up with seasonal wildlife alerts.
- Species-of-the-month feature.
- Landing pages per wildlife event (SEO): "Sloth bear season Sri Lanka", "Frog watching Sinharaja monsoon", "Minneriya elephant gathering tours", "Trincomalee diving season".
- Partner page for eco-lodges and homestays `[ ___ ]`.

**F. Live park & weather status widget**
A CMS-managed notice bar/section for closures and conditions (e.g., Yala Blocks 1 & 2 closed in a drought period; heavy monsoon rain advisories). Must be easy for the team to update. Include "Last updated: [date]".

---

## 9. TOURS & PACKAGES

Tour types:
- Half-day & day tours (Rakwana region)
- Night tours (herping, macro)
- Multi-day Rakwana expeditions (e.g., "3-Day Rakwana Wild Circuit": Morningside herping → waterfalls → Udawalawe safari)
- All-island naturalist journeys (7, 10, 14 days) combining Rakwana with other regions
- Diving trips (coast depends on season)
- Custom / private trips ("Build your own")

Tour page template:
- Title, hero gallery, summary, duration, difficulty, group size, best season, price `[ ___ ]` ("From $___ per person"), naturalist lead, day-by-day itinerary, what's included / not included `[ ___ ]`, what to bring, permits & tickets, safety notes, map, FAQs, related tours, "Enquire / Book" sticky button, WhatsApp quick button.

---

## 10. ADVANCED FEATURES

1. **Smart filters** on Experiences & Tours: difficulty · duration · distance from Rakwana · best month/season · wildlife focus (birds / herps / mammals / insects / marine) · day or night · permit needed · family-friendly · leech level · fitness level · group size · price range · naturalist.
2. **Interactive map** (Leaflet/Mapbox) — Rakwana zones + all-island destinations, filter by category, click pin → place card.
3. **Trip Builder** — choose months, interests, fitness, days → suggests a sample itinerary and sends it as an enquiry.
4. **Wildlife Calendar** (Section 8).
5. **Species Guide** — searchable field guide (name, local Sinhala name, scientific name, endemic yes/no, conservation status, where/when to see, photo credit). Seed with a few placeholders; team adds later.
6. **Booking & enquiry system** — enquiry form (dates, group size, interests, budget, message), WhatsApp click-to-chat, optional online deposit payment `[ payment provider ___ ]`, availability calendar `[ ___ ]`.
7. **Multi-language support** (i18n-ready structure).
8. **Multi-currency display**.
9. **Reviews module** (only real reviews; moderation; empty state).
10. **Blog/Journal** with categories and tags.
11. **Newsletter integration** `[ provider ___ ]`.
12. **Admin / CMS** — non-technical team must be able to edit tours, prices, team, calendar, notices, blog, species, gallery.
13. **Downloadable trip guide PDF** per tour `[ optional ]`.
14. **Weather widget** for Rakwana `[ optional ]`.

---

## 11. DATA MODEL (CMS collections)

- **Activity:** title, slug, category, zone/destination, summary, description, images, difficulty, duration, distance_from_rakwana, best_months[], wildlife_focus[], day_or_night, permit_required, family_friendly, leech_level, fitness_level, price_from, naturalists[], safety_notes, related_tours[]
- **Tour:** title, slug, type, duration_days, itinerary[], inclusions[], exclusions[], price_from, group_size, best_months[], lead_naturalist, activities[], destinations[], seasonal_collection, images
- **Destination / Place:** name, region/zone, coordinates, description, best_months[], highlights[], permit_required, images
- **Naturalist:** name, role, specialities[], bio, languages[], certifications, photo, favourite_species, tours[]
- **Calendar Month:** month, highlights[], regions_best[], weather_notes, featured_tours[]
- **Species:** common_name, sinhala_name, scientific_name, group, endemic, iucn_status, where_to_see[], best_months[], photo, photo_credit
- **Notice:** title, message, severity, start_date, end_date, last_updated
- **Review:** name, country, tour, rating, text, date, verified (real only)
- **Blog Post:** title, slug, author (naturalist), category, tags, body, images, date

---

## 12. PLAN YOUR TRIP (practical info)

- How to reach Rakwana (from Colombo, Galle, Ella, Udawalawe) — note roads are narrow and slower than maps suggest.
- Where to stay `[ partner lodges ___ ]`
- Weather & seasons by region (link to Wildlife Calendar)
- What to pack (leech socks, rain jacket, headlamp, binoculars, quick-dry clothing, reef-safe sunscreen for diving)
- Leeches & rainforest tips
- Permits & entry: Sinharaja tickets (now sold with a guided walk), Forest Department approval for restricted areas (Handapan Ella plains, Gongala summit zone), national park safari tickets
- Safety: monsoon rain, slippery rocks, landslide awareness, snake safety, emergency contacts `[ ___ ]`, insurance recommendation
- FAQs `[ add more later ]`
- Policies: booking, cancellation, weather changes, privacy `[ ___ ]`

---

## 13. RESPONSIBLE TRAVEL (About page section)

- No touching, handling, collecting or baiting wildlife; flash use rules for night photography.
- Respect for permits and protected areas; only licensed routes.
- Small groups to reduce disturbance.
- Leave no trace.
- Local employment and community benefit (Rakwana villages, tea-estate communities).
- Conservation support `[ partner organisations / donations ___ ]`.

---

## 14. SEO & TECHNICAL

- Tech stack: `[ choose ___ ]` (suggested: Next.js or Astro + headless CMS such as Sanity/Strapi/WordPress headless; Tailwind CSS; hosting on Vercel/Netlify).
- SEO: unique meta titles/descriptions, Open Graph images, schema.org markup (TouristTrip, TouristAttraction, LocalBusiness, Person, FAQPage, Review only when real), XML sitemap, clean URLs, hreflang for languages.
- Target keywords (examples): "Rakwana tours", "Sinharaja Morningside guide", "herping tours Sri Lanka", "Sri Lanka naturalist guide", "sloth bear season Sri Lanka", "Sri Lanka green season wildlife", "Trincomalee diving season", "Sri Lanka waterfall hiking".
- Analytics `[ ___ ]`, cookie consent, GDPR-friendly forms, spam protection (honeypot/reCAPTCHA).
- Fast loading on slow mobile connections; image CDN.

---

## 15. TONE OF VOICE & COPY

- Warm, knowledgeable, calm, honest. Speak as local naturalists ("we", "our forest").
- Short sentences, sensory language (mist, birdsong, frog calls, river stones).
- Educational without being academic; include fun species facts.
- Never exaggerate or guarantee sightings — say "good chances" / "often seen".
- English UK/US: `[ choose ___ ]`.

---

## 16. DELIVERABLES

1. Full responsive website with all pages in the sitemap.
2. CMS set up with collections from Section 11 and sample/placeholder content.
3. Design system (colours, typography, components) documented.
4. All placeholders clearly marked for the team to fill.
5. Short admin guide on how to update tours, calendar, notices and team.

**Build order:** design system → Home → Experiences + Destinations → Tours → Wildlife Calendar → Team → Plan Your Trip → Species Guide → Blog → advanced features (Trip Builder, multilingual, payments).

---
*End of master prompt.*
