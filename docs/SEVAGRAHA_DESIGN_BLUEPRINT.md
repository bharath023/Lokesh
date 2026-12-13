# SEVAGRAHA — Complete Product Design, Brand System, Copy & Production Blueprint

**Core Idea:** `Seva + Artha + LOKATION` — India's "One Nation, One Application" platform uniting verified giving (**Sevartha**), local livelihoods (**Lokartha**), and DIGIPIN-precise neighbourhood mapping (**LOKATION**, always spelled with a `"K"`).

---

## Deliverable 1: Sitemap & Section-by-Section Wireframes

### Site Map
- `/` — **Homepage** (14 structured narrative & conversion sections + bilingual EN/HI switch)
- `/cause/[slug]` — **Cause Template Page** (Sevartha NGO / Community Kitchen / Drive detail + UPI Give simulator + volunteer shift card)
- `/seller/[slug]` — **Seller Storefront Template Page** (Lokartha Artisan / Farmer / SHG storefront + origin/GST disclosures + direct order flow)
- `/story/[slug]` — **Impact Story Template Page** (Before/After progress narrative + DIGIPIN audit trail + consent standard)
- `/lokation` (or `#lokation` anchor) — Interactive DIGIPIN 3D Map Explorer
- `/partners` (or `#partners` anchor) — NGO, Seller, Volunteer, CSR & Government tracks
- `/legal/*` — Privacy Policy (DPDP Act 2023), Terms, Refund Policy, Grievance Officer Desk

### Section-by-Section Wireframe Blueprint (Homepage)
1. **Hero (`#hero`)**: Full-bleed golden-hour drone photography descending from India overview into a living neighbourhood street/courtyard with glowing **LOKATION** pins (`48K-9P2`, `39A-4D7`). Left editorial stack: Eyebrow + H1 + sub-line + `Join Early Access Waitlist` + `Explore LOKATION Grid` + Store pre-launch badges + 4-column transparent Pre-Launch Readiness Ticker.
2. **The Problem (`#problem`)**: 2-column contrast layout on warm ivory handloom grid — Left card (`#F3EDE1`) outlines fragmented giving & middlemen; Right card (`#1E2A5A` deep indigo) reveals Sevagraha's unified solution.
3. **Three Pillars (`#pillars`)**: 3 equal-height interactive cards with top accent bars (`#2E8B57` Sevartha, `#C85A32` Lokartha, `#1E2A5A` LOKATION), Sanskrit root definitions, metrics badge, and deep-link CTAs into Cause/Seller templates and LOKATION.
4. **How It Works**: 3-step horizontal progression (`01 Discover Nearby` $\rightarrow$ `02 Give or Buy in One Tap` $\rightarrow$ `03 See Verified, Doorstep Impact`) over subtle rangoli dot geometry.
5. **LOKATION + GeoAI Deep-Dive (`#lokation`)**: Dark indigo (`#111838`) contrast band with global-to-India DIGIPIN zoom toggle, 4 colour-coded layer pills (`Causes`, `Needs`, `Volunteers`, `Sellers`), interactive 3D Three.js globe (`LokationGlobe3D.tsx`) with GeoAI hotspot rings & animated routing pulses, scrollable DIGIPIN pin cards, and an interactive **GeoAI Spatial Intelligence Copilot** (`LokationGeoAIPanel.tsx`) computing live geodesic distances & spatial matches.
6. **Trust & Transparency (`#trust`)**: 2×2 high-contrast grid explaining (1) Multi-stage NGO/cause verification, (2) UPI & RBI-authorised split settlement, (3) End-to-end outflow tracking, and (4) DPDP Act 2023 privacy by design.
7. **Impact Stories (`#stories`)**: Clear pre-launch disclaimer banner + 3 editorial cards using dignified natural-light Indian photography and before/after template flows, each linking to its full page template.
8. **For Partners (`#partners`)**: 5 equal track cards (`NGOs/Trusts`, `Artisans/Farmers/SHGs`, `Volunteers/Youth`, `Corporate CSR`, `Government/Civic Bodies`) with direct pre-filled Waitlist Modal triggers.
9. **3D App Showcase (`#showcase`)**: Left interactive floating 3D smartphone mockup (`PhoneMockup3D`) tilting dynamically between 4 screens (`Donate Flow`, `Impact Ledger`, `Lokartha Storefront`, `LOKATION DIGIPIN Grid`); Right interactive selector + 8 Indian language script pills.
10. **Team & Vision + 11. Press & Partners**: Side-by-side cards showing mission statement, stewardship structure, and clearly marked `[Partner Logo Slot]` placeholders (zero fabricated logos or stats).
12. **FAQ (`#faq`)**: Accessible accordion covering verification, Lokartha differentiation, LOKATION/DIGIPIN precision, 0% charity platform fee, and DPDP data protection.
13. **Final CTA Band**: Deep indigo band with inline 4-field Waitlist form, WhatsApp direct link, and app download waitlist trigger.
14. **Footer**: Legal incorporation notice placeholder, Grievance Officer desk, template links, DPDP/Terms/Refund links, and EN/हिन्दी toggle.

---

## Deliverable 2: Brand Design System

- **Logo Usage**: Deep Indigo (`#1E2A5A`) rounded badge housing the Devanagari `"स"` / Lotus emblem framed in Saffron-Marigold (`#F2A900`). Clear space equal to `0.5x` badge height on all sides; never stretch or place on low-contrast busy backgrounds without a scrim.
- **Colour Tokens**:
  - Clean Warm Ivory (Primary Canvas): `#FBF8F2`
  - Warm Sandstone Surface: `#F3EDE1`
  - Deep Indigo (Trust & Primary Brand): `#1E2A5A` / `#111838`
  - Saffron-Marigold (Warmth & Primary Action): `#F2A900`
  - Leaf Green (Sevartha Growth & Impact): `#2E8B57`
  - Earthy Terracotta (Lokartha Craft & Soil): `#C85A32`
- **Typography Scale (Multilingual Ready)**:
  - Display: `'Mukta', 'Noto Sans Devanagari', sans-serif` — H1 `clamp(2.25rem, 4.5vw, 3.75rem)` Extrabold; H2 `2.25rem–3rem`; H3 `1.25rem–1.5rem`.
  - Body: `'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Kannada', sans-serif` — Base `16px` (`1.6` line-height), minimum `14px` for labels.
  - Technical / DIGIPIN Mono: `'Space Grotesk', monospace` for DIGIPIN codes (`48K-9P2-7M1X`) and step numbers.
- **Iconography & Motifs**:
  - `lucide-react` 1.5–2px stroke icons for crisp UI clarity.
  - `.motif-handloom` (`32px` warp/weft indigo-terracotta micro-grid) and `.motif-rangoli-subtle` (`28px` offset saffron-indigo dot matrix) used at `3–14%` opacity for subtle Indian heritage without visual clutter.
- **Motion Principles**:
  - GSAP + ScrollTrigger entrance reveals (`28px` upward ease `power2.out`, `once: true`).
  - Donation ripple pulse (`2.2s` outward saffron/green ring) on live action confirmations.
  - Strict `@media (prefers-reduced-motion: reduce)` override and static WebGL fallbacks for low-end Android smartphones.

---

## Deliverable 3: Complete English & Hindi Homepage Copy

All 14 sections of final English and Hindi (`हिन्दी`) copy are implemented verbatim in `src/data/siteContent.ts` (`SITE_COPY.en` and `SITE_COPY.hi`) and switch live in the header and footer of the site.

---

## Deliverable 4: Production Code Templates

Implemented in `f:\Lokesh\src`:
- Homepage: `src/pages/HomePage.tsx` + `src/components/HeroDroneSection.tsx`
- 3D Interactive Modules: `src/components/three/LokationGlobe3D.tsx` & `src/components/three/PhoneMockup3D.tsx`
- Cause Template: `src/pages/CauseTemplatePage.tsx`
- Seller Template: `src/pages/SellerTemplatePage.tsx`
- Impact Story Template: `src/pages/ImpactStoryTemplatePage.tsx`
- Compliance & Conversion: `src/components/WaitlistModal.tsx` & `src/components/DpdpConsentBanner.tsx`

---

## Deliverable 5: Production Shot List (Photos, 3D Renders, Drone Footage & Mockups)

| Asset ID | Category | Subject & Direction | Aspect / Spec | Status in Repo |
| :--- | :--- | :--- | :--- | :--- |
| `SHOT-01` | Drone Video / Hero Still | Slow golden-hour drone descent from India macro landscape into a bustling local market street, temple courtyard & farms, composited with glowing DIGIPIN grid lines & LOKATION pins. | 16:9 • 4K 24fps (ProRes / WebM + poster `.jpg`) | Prototype still generated at `public/images/hero-india-drone.jpg` |
| `SHOT-02` | Editorial Photo (Sevartha) | Natural-light candid of diverse Indian volunteers joyfully serving fresh hot meals in stainless steel thalis at a clean sunlit community kitchen courtyard. | 4:3 • Natural warm color grade | Generated at `public/images/sevartha-kitchen.jpg` |
| `SHOT-03` | Editorial Photo (Lokartha) | Proud Indian master handloom weaver & woman artisan holding terracotta pottery in a sunlit rural workshop. Dignity, craft detail, zero pity. | 4:3 • Natural window light | Generated at `public/images/lokartha-artisan.jpg` |
| `SHOT-04` | Editorial Photo (Farmers/SHG) | Smiling Indian smallholder farmers & women's cooperative sorting fresh turmeric, leafy greens, millets & tomatoes in woven baskets at dawn. | 4:3 • Golden morning light | Generated at `public/images/farmer-shg.jpg` |
| `SHOT-05` | 3D Render / Interactive | Globe-to-India 3D DIGIPIN spatial map zooming into 4m×4m grid cells with toggleable Causes, Needs, Volunteers & Sellers layers. | WebGL / Three.js + Mapbox GL / MapLibre | Live in `src/components/three/LokationGlobe3D.tsx` |
| `SHOT-06` | 3D Phone Mockups | Photorealistic rotating smartphone showcasing 4 live UI screens: (a) Sevartha UPI Donate Flow, (b) Impact Tracker, (c) Lokartha Storefront, (d) LOKATION Map. | WebGL / Three.js high-DPI canvas texture | Live in `src/components/three/PhoneMockup3D.tsx` |
| `SHOT-07` | Real-World Shoot (Post-Pilot) | 3–5 documentary mini-portraits (photo + 30s vertical reel + signed consent) of pilot NGOs, FPOs, SHG women, and student volunteers. | 9:16 & 4:3 • Signed DPDP release | Scheduled for Phase 1 Pilot Onboarding |
