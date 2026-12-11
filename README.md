# Boardwith investor deck

> **Branch `cs6971-final-pitch-solo`** (1 December 2026): the classroom submission and presentation for CS 6971, where the founder is the whole team. Same as `cs6971-final-pitch` except slide 8, which presents the founder alone (`Founder.jsx`): photo, name, and four reasons he fits the problem (lived it twice, built identity verification at Copart, builds the product himself, full-time through Mitacs). `cs6971-final-pitch` keeps the three-person team for investors.
>
> **Branch `cs6971-final-pitch`** (1 December 2026): the CS 3971/6971 final pitch, 7 or 9 December 2026. **5 minutes, 11 slides, then Q&A.** Built from `final-pitch` and ordered to the course's "How to pitch" structure (Dominic Blakely, 30 November 2026). Traction is the Boardwith dashboard on 1 December 2026; Mitacs Accelerate was approved that day. Deployed on Vercel (`vercel.json`); give it its own Vercel project that tracks this branch.
>
> | # | Slide (course order) | Rubric line it answers |
> | --- | --- | --- |
> | 1 | Introduction and hook: logo, sector, contact; the story is the hook | Organized, professional, enthusiastic |
> | 2 | Problem: airline help stops at each gate (45 min, 25–30 min, ≈30%) | Problem and pain points, justified with data |
> | 3 | Research: 59%, 77%, 58%; what we heard; what we changed | Problem and market, justified with data |
> | 4 | Solution and value proposition: "Peace of mind for families, without buying a second ticket." | Value proposition |
> | 5 | Prototype: four app screens from the Figma prototype (sign-up, the two checks, your match, the refundable deposit), each with the live pilot's status; tests, insights, next | Prototype / proof of concept |
> | 6 | Market: TAM C$198–285M, SAM C$28.7–41.5M, SOM ≈ C$5.5M bookings in year 3 (circles to scale); year 1, after the pilot: 372 | Target market and viability |
> | 7 | Competition: the positioning map (one airport → the whole trip; unchecked → checked), Boardwith alone top right without a second ticket; airline assistance "based on screening" | Benefit, competitive advantage, differentiation |
> | 8 | Team: on `-solo`, the founder alone with four reasons he fits the problem; on `cs6971-final-pitch`, the three founders. Mitacs (approved) and supporters on both | Team, values aligned with the problem |
> | 9 | Financial model: the C$275 → ≈ C$27 waterfall; a path-to-break-even chart (what we keep each month at ≈ C$37 a trip, the harmonic mean of C$27 and C$55, against ≈ C$7,200 of running costs, founder paid: break-even month 24; C$27 and C$55 as faint range lines); the forecast table with a pilot row (10 trips) before years 1–3 | Basic financial model and forecast |
> | 10 | Road map, traction and ask: 17 travellers, 5 companions, 1 match, 22 sign-ups in 30 days; dated milestones; C$100,000 as 12 months of runway to a seed round, use of funds with amounts (founder paid months 5–12; Mitacs pays months 1–4); what this room can give | Ask |
> | 11 | Close: logo, "The gates change. The face doesn't.", "With Boardwith, you can match right, so you travel light.", contact | Easy follow-up (the course's last step) |
>
> The notes tabs read **5 min** (the script, about 650 words, 4:40 on the timer's per-slide targets) and **Notes** (delivery notes and the answers to have ready for Q&A). No backup slides; leave slide 11 up during Q&A. Interviewees aren't named on screen. Keys 1–9 and 0 jump to slides 1–10; End goes to slide 11. `/?print` gives the 11-page submission PDF: no sources line, no "Pre-seed. Confidential." line and no confidentiality note on the cover (switch them back on with `output` in `src/data/startupData.js`). Sources stay in the speaker notes and phone reading mode.
>
> **Before the pitch:**
> 1. App screens on slide 4 (optional): export three phone screens from Figma (app UI v2) as PNG to `public/images/` and set `app.items[].src` on the solution slide in `src/data/startupData.js`. When all three are set they replace the illustration.
> 2. Slide 5's phones are exported from `Boardwith_UI_draft.zip` (app UI v2): 1·03, 5·20, 3·10 and 2·08, cropped from the 390 × 844 frames at 3× and saved as `public/images/proto-*.webp`. To swap a screen, export another frame and change that step's `shot`.
> 3. Update slide 10's traction numbers from the dashboard the night before, and the matching sentence in its script.
> 4. Run `npm run build && npm run check`.

Web presentation for the Shadow Institute Gate 1 pitch (7 October 2026) and 20-minute investor meetings. 10 core slides plus 7 backups (A1–A7), built with React and Vite and deployed on Netlify.

**Order (5 October 2026):** the dry-run panel's rebuilt five-minute pitch: 1 your story, 2 the problem, 3 why now, 4 the solution, 5 how it works, 6 trust and safety, 7 market, 8 business model, 9 traction and team, 10 the ask. Backups: A1 six conversations, A2 market sizing, A3 three-year scenario, A4 unit economics, A5 competition, A6 go-to-market, A7 trust, safety and trip terms. The 5-minute script is about 600 words (about 4:30 spoken).

All copy lives in `src/data/startupData.js`. Slide components only lay it out.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/
```

### Images

The converted images are committed in `public/images/`. To redo them, put the originals in `source-images/` (the names are listed in `source-images/README.md`) and run `npm run images`, then commit `public/images/` and `public/favicon.png`. The two airport scenes are drawn as SVGs and committed in `source-images/`; the script renders them too.

**Team photos (slide 9)** are matched by first name. A file with "headshot" in its name, such as `Aditya_headshot_portrait_4x5.jpg`, is used as supplied. Any other photo is cropped with the face positions set in `teamJobs()` in `scripts/prepare-images.mjs`. iPhone `.heic` files are converted with the Mac's built-in `sips`; on other systems, export the photo as a JPEG first. If a photo is missing, the slide shows the person's initials in the window frame.

## Presenting

| Key | Action |
| --- | --- |
| → Space PgDn · click right third · swipe left | Next |
| ← PgUp · click left third · swipe right | Previous |
| Home / End | Slide 1 / slide 10 |
| 1–9, 0 | Slides 1–9, 10 |
| A | Backups (A1) |
| Esc | Overview of all 17 slides |
| F | Fullscreen |
| N | Speaker notes (5-min script and 20-min points) |
| T / R | Start or pause / reset the timer |

The URL hash tracks the slide (`#/4`, `#/a2`), so a reload keeps your place. The timer counts down from 5:00 or 20:00, depending on which notes tab is open. It shows each slide's target from the timing table and turns orange when you fall behind.

**PDF:** open `/?print` and use Chrome's "Save as PDF". You get 17 pages at 1920 × 1080: the send-ahead deck, with sources on every page. Keep a copy as the backup for the live pitch.

**Phones** (under 600px wide, or a phone held upright) get a scrolling reading version.

**Founder inputs:** none show on the slides. One sits in slide 1's 20-minute notes (a detail from your own first arrival). The rest are listed in the brief, section 16; until they're settled the slides keep the figures they already use, such as about 88,000 parent journeys (labelled an estimate being re-sized) and about 125 new UNB students (labelled an assumption). If you add one back, write it as `[FOUNDER INPUT: …]` in `src/data/startupData.js`. It then renders as a dashed peach box, and `npm run dev` counts it in a corner badge.

**Print line:** every `?print` page carries "Boardwith. Pre-seed. Confidential." top left, and the flight path with the plane at that slide along the bottom.

## Checking the layout

```bash
npm run build && npm run check
```

`scripts/check-deck.mjs` renders every slide at 1920 × 1080 with the real fonts and fails if any text:

- runs into the flight path (below y 1000),
- runs off the sides, or
- overlaps other text.

It also lists any text under 32px, so you can confirm it's only sources, footnotes and tags. It saves screenshots at 1920 × 1080, 1366 × 768 and 820 × 1180, a 390 × 844 reading-mode capture and `deck.pdf` to `screenshots/`. It needs Chromium (`CHROMIUM_PATH`, default `/opt/pw-browsers/chromium`). For a quick pass while editing copy, `npm run check -- --layout-only` prints the report and skips the screenshots and PDF.

## Deploy

Connect the repository in Netlify. `netlify.toml` sets the build command, the publish folder, the SPA redirect and the `noindex` and security headers. The deck names interviewees, so keep the URL unlisted, and turn on password protection if your plan has it.

## What's on a slide

Each core slide carries what the panel asked for: one headline, at most one sub line, and three to five points, each a number or a short line the presenter actually says. Quotes, the working behind each number and anything said but not shown stay in the speaker notes; a slide's 20-minute notes open with a "Said, not shown" line. Sources appear in the notes panel, the `?print` PDF and phone reading mode, never on the live stage. On the core slides only estimates, assumptions, projections, concept screens and planned features carry a tag; untagged numbers are evidence. The backups keep every tag, Evidence included.

Backup A3's bars stack parents (base) and students (top, a lighter hatch running the other way), named on the year-3 bar only; the totals sit on top. Backup A2's ladder has five rungs: the total, the three serviceable rungs (parents, students, both) and the obtainable rung, which adds UNB's new students to their parents.

Illustrations (all original, in the palette of the airport scenes):

- **Slide 1:** `cover-story.webp`, a portrait crop of `story-alone.webp`: the founder's mother alone in a grey terminal, holding a phone with no Wi-Fi, under signs pointing every way. It's the original grey airport scene with the husband removed (the interviews found need follows being alone). Source: `source-images/story-alone.svg`.
- **Slide 2:** `JourneyGap.jsx` draws Delhi → Toronto → Fredericton: airline help is a short solid teal stretch at each airport; the flights and the Toronto layover (immigration, bags, new gate) are dashed and marked "alone", with the mother standing in the layover.
- **Slide 3:** `WhyNowScene.jsx`, an assistance desk with a wheelchair sign and a new fee tag (the slide's one orange element), wheelchairs parked for the people who need them, and the mother beside her suitcase.
- **Slide 4:** `solution-together.webp`, the warm scene with the husband removed: the mother's hand on the companion's arm while he points the way. It enters black and white and fills with colour each time the slide is shown. Source: `source-images/solution-together.svg`.
- **Slide 6:** `TrustBadges.jsx`, four badges: two ID cards under a shield, a card locked until the plane lands, a rematch, and language, mobility and nerves.
- **Slide 7:** a route drawing (India → Canada now, India → US next) and `TravellerBadge` figures in `People.jsx`: parents, first-time students, a traveller facing a language barrier, a traveller with low vision.
- **Slide 8:** `Waterfall.jsx`, one trip from the C$275 the family pays down to the C$28 Boardwith keeps; insurance is a dashed marker because it's a yearly policy in the budget, not a per-trip cost.
- **A6:** the visiting mother and a student flying home (`People.jsx`), as before.

To redraw the two scenes, edit the SVGs in `source-images/` and run `npm run images`: it renders them at 2800 × 1800 and writes 2000px WebPs (quality 82), plus the cover, a 1040 × 1520 crop starting at x 772, y 280.

## Where the build departs from the brief

- **Fonts are self-hosted** through Fontsource (the brief allows this) instead of loaded from Google Fonts. There's no third-party request, and the layout check measures the real faces. Headlines and the hero use Anek Latin at 87.5% width (semi-condensed), which the brief describes as the signage look.
- **Diagram and chart labels on core slides are 26–30px** (slide 5's step details and screens, slide 7's ladder labels and traveller names, slide 8's waterfall labels, slide 9's traction labels and team lines). Headlines, the big numbers and the lines the presenter reads stay at 32px or more. `npm run check` lists every size under 32px.
- **Slide 10:** every use-of-funds segment is white at stepped opacity (100, 78, 58, 40, 24%). None is orange, because the slide's one orange element is the C$75,000.
- **Team photos:** the matched headshots (`source-images/*_headshot_portrait_4x5.jpg`, 1200 × 1500) are converted as they are to 600 × 750 WebP, with no re-cropping. The window frame shows them with `object-fit: cover` and `object-position: 50% 40%`.
- **Backups A2 and A4** set their tables at 24–26px; everything in them only fits at those sizes, and cutting words would mean cutting brief copy.
- **Slide 5's concept phones** are 240 × 420, not 480, so the headline, the sub and the five-step row fit. Each screen's content ends about 300px down, so nothing is cropped.
- **Lighthouse** scores weren't measured in this environment. Run Lighthouse on the Netlify preview to confirm the 95+ accessibility and 90+ performance targets.
