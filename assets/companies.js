// ============================================================
// COMPANY LIST
// This is the ONLY file you normally need to edit to update the site.
//
// TO ADD TODAY'S NEW HIGHLIGHT:
//   1. Save the new dashboard HTML file (exactly as generated,
//      no edits needed) into the "companies" folder.
//   2. Copy one {...} block below, paste it at the BOTTOM of the
//      list (after the last entry, before the closing "];").
//   3. Fill in the fields for the new company.
//   4. Set "file" to match the filename you saved in step 1.
//   5. Save this file and commit the change on GitHub.
//      The homepage always shows whichever entry is LAST in this
//      list, and the archive lists everything, newest first.
//
// Nothing else on the site needs to change.
// ============================================================

const COMPANIES = [
  {
    slug: "arm-holdings",                 // short id, lowercase-with-dashes, must be unique
    name: "Arm Holdings plc",             // full company name
    ticker: "NASDAQ: ARM",                // exchange + ticker
    sector: "Semiconductor IP / AI Compute",
    industry: "Semiconductors",
    subIndustry: "Semiconductor IP & Design",
    tags: ["Near-Monopoly", "Geopolitically Critical"],
    dateFeatured: "2026-08-11",          // YYYY-MM-DD, the day you're posting this
    price: "$161.56",
    score: "9 / 14",
    martinero: 69,
    momentum: { status: "steady", recent: 22.8, prior: 23.9 },
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 27.1 },
    blurb: "Arm's Q2 FY2027 revenue rose 27% YoY to a record $1.44B. License revenue jumped 50% and data-center royalties doubled, but total royalties grew only 8%. The stock has fallen about 63% from its June high, so P/S of about 31.6x is now close to its own FY25-26 average. GAAP margins stay volatile and SoftBank owns about 87%, so the score holds at 9/14 (Martinero Index 69).",
    file: "companies/arm-holdings.html"   // path to the dashboard file you saved
  },

  {
    slug: "asml-holding",
    name: "ASML Holding N.V.",
    ticker: "AMS: ASML (also NASDAQ ADR)",
    sector: "Semiconductor Lithography Equipment",
    industry: "Semiconductors",
    subIndustry: "Semiconductor Equipment",
    tags: ["Near-Monopoly", "Geopolitically Critical"],
    dateFeatured: "2026-08-12",
    price: "€1,338.80",
    score: "10 / 14",
    martinero: 77,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 15.6, prior: 2.6 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 55.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Sole supplier of EUV lithography systems, the chokepoint behind every leading-edge chip. Q3 2026 revenue was a record €11.7B (+55% YoY) at a 57.5% gross margin, and the FY2026 sales guide is €44-45B. It clears margin, ROIC and balance-sheet bars comfortably. After a ~14% pullback since August, trailing P/E (~39x) is only modestly above its own average, so the valuation miss is now narrow; the 5-yr FCF CAGR still misses, a base-effect artifact of FY2021.",
    file: "companies/asml-holding.html",
    personalNote: "ASML is where my portfolio started, 13 years ago, and I still own it. It also taught me a lesson. It nearly doubled fast, so I sold a chunk to bank some profit — a mistake in hindsight, given how far it has run since. For me it has been a tenbagger. ASML holds a near-monopoly on the EUV lithography machines behind every leading-edge chip, which is exactly why the US leans on the EU over what it can export, and to whom. It's one leg of the ASML-TSMC-NVIDIA chain driving the AI buildout — boom or bust, I honestly don't know."
  },

  {
    slug: "nvidia",
    name: "NVIDIA Corporation",
    ticker: "NASDAQ: NVDA",
    sector: "AI Compute / Data Center Semiconductors",
    industry: "Semiconductors",
    subIndustry: "AI Compute / GPU Design",
    tags: ["Magnificent Seven", "Geopolitically Critical"],
    dateFeatured: "2026-08-13",
    price: "$155.46",
    score: "12 / 14",
    martinero: 90,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 65.5, prior: 114.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 FY2027", growth: 103.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Dominant AI accelerator supplier: Data Center is about 93% of revenue. Q3 FY2027 revenue was a record $115.8B (+103% YoY) at a 74.8% GAAP gross margin and a 66.9% GAAP operating margin, with Q4 guided to $130B. Founder-CEO Jensen Huang resigned on 12 Nov and was reinstated on 23 Nov, with an independent investigation still to conclude; the shares fell about 28% from August into the print. The trailing P/E is now about 17x against a roughly 63x five-year average; the misses remain FCF conversion and thin insider ownership.",
    file: "companies/nvidia.html"
  },

  {
    slug: "broadcom",
    name: "Broadcom Inc.",
    ticker: "NASDAQ: AVGO",
    sector: "Semiconductors + Enterprise Infrastructure Software",
    industry: "Semiconductors",
    subIndustry: "Diversified Semiconductors & Infrastructure Software",
    tags: [],
    dateFeatured: "2026-08-14",
    price: "$397.98",
    score: "10 / 14",
    martinero: 82,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 66.7, prior: 23.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q4 FY2026", growth: 96.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Diversified semiconductor and enterprise software conglomerate: custom AI accelerators and networking alongside VMware virtualization. FY2026 revenue rose 67% to $106.5B with a 51.4% operating margin, and Q4 AI semiconductor revenue jumped 245% to $22.3B. It clears the growth, margin, ROIC and balance-sheet bars comfortably; the misses are market concentration, thin insider ownership, a P/E still above its own average and a share count 15% higher since FY2022.",
    file: "companies/broadcom.html",
    personalNote: "I used to own Broadcom and sold it in 2026. Not because I lost faith: I still believe in the company and plan to buy it again. So read this dashboard knowing that I like the business."
  },

  {
    slug: "demant",
    name: "Demant A/S",
    ticker: "CPH: DEMANT",
    sector: "Hearing Healthcare / MedTech",
    industry: "MedTech",
    subIndustry: "Hearing Aids",
    tags: [],
    dateFeatured: "2026-08-15",
    price: "DKK 358.80",
    score: "7 / 14",
    martinero: 57,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 2.5, prior: 3.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 21.5 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Danish hearing-aid and hearing-healthcare group. Q3 2026 revenue rose +21% reported (+11% organic) on the Oticon Reveal launch and the KIND acquisition, guidance was raised to 7-8% organic growth, and buybacks resume. Margins and leverage (~3x net debt/EBITDA, above target) are still mixed, and only half the criteria clear the bar.",
    file: "companies/demant.html",
    personalNote: "As an ex-employee, I hold an oversized position in my portfolio. Somewhere between growth and blue chip: it grows mid-single digits, but the share price swings far more than the business does — maybe a case for buying low and selling high, if you can time it. The sector behaves like an oligopoly and is consolidating — GN just sold its hearing business to Amplifon, and Demant bought a retail chain of its own. Major launch years tend to be strong; the year after, more moderate. Right now it's riding real momentum — a multi-month rally, strong H1 2026 results and upgraded guidance, a well-received launch with another coming, cost cuts behind it, and that acquisition settling in. Let's see how far it goes."
  },

  {
    slug: "meta",
    name: "Meta Platforms, Inc.",
    ticker: "NASDAQ: META",
    sector: "Social Media / Digital Advertising + AI Infrastructure",
    industry: "Technology",
    subIndustry: "Social Media & Digital Advertising",
    tags: ["Magnificent Seven"],
    dateFeatured: "2026-08-16",
    price: "$641.69",
    score: "9 / 14",
    martinero: 75,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 22.2, prior: 21.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 26.1 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Dominant in social media and digital advertising, now pouring capital into AI infrastructure. Q3 2026 revenue grew 26% to $64.6B, but GAAP operating income fell 37% on a $9.9B legal charge. Capex guidance is $135-145B, and free cash flow was negative in the quarter. Margins, returns on capital and valuation-vs-history clear the bar; capex intensity and FCF conversion do not.",
    file: "companies/meta.html"
  },

  {
    slug: "microsoft",
    name: "Microsoft Corporation",
    ticker: "NASDAQ: MSFT",
    sector: "Cloud Computing / Enterprise Software",
    industry: "Technology",
    subIndustry: "Cloud Computing & Enterprise Software",
    tags: ["Magnificent Seven"],
    dateFeatured: "2026-08-17",
    price: "$523.88",
    score: "9 / 14",
    martinero: 66,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 17.8, prior: 14.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q1 FY2027", growth: 19.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Cloud and enterprise software giant whose September 2026 quarter showed revenue up 19% and Azure growth accelerating to 48%. Operating margin hit a quarterly high near 50%, though quarterly capex of $39B (about 43% of revenue) keeps free cash flow squeezed.",
    file: "companies/microsoft.html"
  },

  {
    slug: "nkt",
    name: "NKT A/S",
    ticker: "CPH: NKT",
    sector: "Power Cables / Energy Transition Infrastructure",
    industry: "Industrials",
    subIndustry: "Power Cables & Electrical Equipment",
    tags: [],
    dateFeatured: "2026-08-18",
    price: "DKK 840.00",
    score: "6 / 14",
    martinero: 63,
    momentum: { status: "decelerating", recent: 9.6, prior: 26.7 },
    quarterYoY: { period: "Q3 2026", growth: 3.2 },
    blurb: "Danish power-cable maker for the subsea and land grid buildout. Q3 2026 revenue was EUR 966m (+3.2% reported, -7% organic at standard metal prices) with operational EBITDA of EUR 111m, and NKT now expects the upper end of its EUR 400-430m 2026 range. Net cash is still EUR 471m, but free cash flow is deeply negative (-EUR 468m over Q1-Q3) as the capex programme continues. The scorecard stays more miss than hit.",
    file: "companies/nkt.html"
  },

  {
    slug: "nn-group",
    name: "NN Group N.V.",
    ticker: "AMS: NN",
    sector: "Insurance / Asset Management",
    industry: "Financial Services",
    subIndustry: "Insurance",
    tags: [],
    dateFeatured: "2026-08-18",
    price: "€77.94",
    score: "7 / 14",
    martinero: 57,                    // Martinero Index (weighted 1-100 score, see About)
    quarterYoY: { period: "H1 2026", growth: -0.2 },
    blurb: "Dutch insurance and asset manager, mostly Netherlands-focused life and pension products. Solid capital generation and a high dividend yield, but growth and market-position criteria keep it under half the checklist met.",
    file: "companies/nn-group.html"
  },

  {
    slug: "visa",
    name: "Visa Inc.",
    ticker: "NYSE: V",
    sector: "Global Payments Network",
    industry: "Financial Services",
    subIndustry: "Payments Networks",
    tags: ["Duopoly"],
    dateFeatured: "2026-08-18",
    price: "$401.87",
    score: "7 / 14",
    martinero: 67,
    momentum: { status: "accelerating", recent: 14.8, prior: 11.3 },
    quarterYoY: { period: "Q4 FY2026", growth: 13.2 },
    blurb: "The toll-booth on global card payments, alongside Mastercard in a genuine duopoly. FY2026 revenue grew 15% to $45.9B (Q4 +13%) and margins and returns on capital stay exceptional. Multi-year growth is still below the 15% bar, free-cash-flow conversion slipped just under 80%, and the shares now trade slightly above their own recent P/E average.",
    file: "companies/visa.html",
    personalNote: "Visa caught my attention for the sub-sector — Visa and Mastercard run a genuine duopoly on card-payment rails, with Amex as a small, closed-loop niche player. Merchants have complained about the fees for years, and they just pass them on — we're all quietly overpaying on every card swipe. It used to feel like a pure blue-chip compounder. Now real-time rails like Pix, UPI and FedNow are built to cut Visa out entirely. Are Visa's golden days ending, or do I just hold and let it grow conservatively?",
    noteUpdate: "Q4 and full-year FY2026 are in: revenue $45.9B (+14.8%), with Q4 up 13%. Two criteria (FCF conversion and entry multiple) now fall just short, so the score is 7 of 14 (Martinero 67).",
  },

  {
    slug: "novo-nordisk",
    name: "Novo Nordisk A/S",
    ticker: "CPH: NOVO-B / NYSE: NVO",
    sector: "Pharmaceuticals / GLP-1 Obesity &amp; Diabetes Care",
    industry: "Pharmaceuticals",
    subIndustry: "GLP-1 & Metabolic Health",
    tags: [],
    dateFeatured: "2026-08-19",
    price: "DKK 285.20",
    score: "10 / 14",
    martinero: 76,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 6.4, prior: 25.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 5.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The maker of Ozempic and Wegovy — still growing revenue every year, but down roughly 75% from its June 2024 peak after two clinical setbacks for its next-gen drug CagriSema and a resurgent Eli Lilly. Q3 2026 sales rose 5.6% in reported DKK (+4% at constant exchange rates) and FY2026 guidance now sits at -2% to +2%. Clears growth, margin, ROIC and balance-sheet bars; misses are capex intensity and weak free-cash-flow conversion as it builds out manufacturing capacity.",
    file: "companies/novo-nordisk.html",
    personalNote: "Today's pick is partly thanks to the media attention Novo Nordisk has gotten since its Q2 results — but there's a personal angle too. I used to own this stock. Over Christmas break in 2023, I reshuffled my portfolio and bought three names at once: Arm, NVIDIA, and Novo Nordisk. All three took off early on. Arm and NVIDIA kept climbing, but Novo went the other way — from a peak around DKK 1,033 on June 25, 2024, down to a low near DKK 225 in March 2026. It wasn't a winner for me, and I don't hold any Novo shares today. But that's a story about my timing, not necessarily the company's potential — which is exactly why it's worth a clear-eyed look."
  },

  {
    slug: "sandisk",
    name: "SanDisk Corporation",
    ticker: "NASDAQ: SNDK",
    sector: "NAND Flash Memory / AI Data Storage",
    industry: "Semiconductors",
    subIndustry: "Memory & Storage",
    tags: [],
    dateFeatured: "2026-08-21",
    price: "$79.24",
    score: "8 / 14",
    martinero: 80,
    momentum: { status: "accelerating", recent: 175.3, prior: 10.0 },
    quarterYoY: { period: "Q1 FY2027", growth: 378.0 },
    blurb: "The NAND flash maker spun off from Western Digital in Feb 2025. Q1 FY2027 revenue was $11.03bn (+378% YoY, +23% QoQ) at an 85.1% non-GAAP gross margin, and Q2 is guided to $12.2-12.6bn. The stock is about 73% below its June peak after an 8-for-1 split and an AI/memory selloff, now trading near 5x trailing and 2.6x forward earnings. It clears growth, margin, ROIC and balance-sheet bars; misses are market share, share count, insider ownership and Kioxia-JV capex, and two criteria can't be tested given the short trading history.",
    file: "companies/sandisk.html",
    personalNote: "I didn't see this one coming. To me, SanDisk was always just the name on the memory card in my old camera — not a stock I'd ever think to check. Then a friend mentioned it to me, already deep into a run I'd completely missed: from around $235 at the start of the year to a peak near $2,354 by late June, on a genuine shortage of the NAND flash memory that AI data centers need for storage. It's cooled off since — down to around $1,569 now, roughly a third off that peak, as the memory-chip trade caught some profit-taking. Still up something like 570% since January, though. I don't own it — I'm overwhelmingly overexposed to AI as it is. But I expect he serves me a good Malbec at our next asado.",
    noteUpdate: "Q1 FY2027 is in: revenue $11.03B (+378%) at an 85.1% non-GAAP gross margin, with Q2 guided to $12.2-12.6B. Prices on this page are adjusted for the 8-for-1 split of 20 Nov, and the shares are far below their June peak. The score stays 8 of 14 (Martinero 80).",
  },

  {
    slug: "palantir",
    name: "Palantir Technologies Inc.",
    ticker: "NASDAQ: PLTR",
    sector: "AI Data Platform / Government &amp; Commercial Analytics",
    industry: "Technology",
    subIndustry: "AI & Data Analytics Software",
    tags: [],
    dateFeatured: "2026-08-21",
    price: "$171.70",
    score: "12 / 14",
    martinero: 93,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 56.1, prior: 28.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 96.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "AI data-fusion platform that started in classified government work and has pushed hard into commercial AI deployment. Q3 2026 revenue grew 96% YoY to $2.31B with a 46.9% GAAP operating margin, and full-year guidance was raised again. Clears growth, margin, cash and even entry-multiple-vs-history bars; misses are commercial-side competition and continued share dilution. Still expensive at about 121x trailing earnings. IMPORTANT: the business will very likely keep executing — the share price is a separate bet, and at this multiple a lot of future growth is already paid for.",
    file: "companies/palantir.html",
    personalNote: "I briefly owned this one. Palantir got hyped hard — at the technological forefront, deeply embedded with the US government and defense establishment, with an outspoken CEO in Alex Karp you either love or can't stand. I bought at the end of that run and sold for a tiny profit — I was late to the show, and if I'm honest, the company never quite felt right for me. The stock showed the hype: from around $16 in late January 2024 to an all-time high of $207 on November 3, 2025 — roughly 13x in under two years, before cooling to around $174 today. On the financial KPIs and business success alone, it might be a good company to own — but at 150x earnings and 74x sales, you're paying almost entirely for growth that hasn't happened yet."
  },

  {
    slug: "tsmc",
    name: "Taiwan Semiconductor Manufacturing Company",
    ticker: "NYSE: TSM (ADR) / TWSE: 2330",
    sector: "Semiconductor Foundry / Advanced Chip Manufacturing",
    industry: "Semiconductors",
    subIndustry: "Semiconductor Foundry",
    tags: ["Near-Monopoly", "Geopolitically Critical"],
    dateFeatured: "2026-08-22",
    price: "$398.73",
    score: "10 / 14",
    martinero: 79,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 35.9, prior: 30.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 41.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's dominant contract chipmaker. Q3 2026 revenue rose 41% in USD to $46.7B with a 58.7% operating margin, and AI/HPC chips are now 68% of sales as 2nm ramps. Capex stays heavy, but net cash keeps growing.",
    file: "companies/tsmc.html",
    personalNote: "I don't own TSMC myself, but it's closer to home than you'd think. I've held ASML for over 13 years, and ASML builds the extreme-UV lithography machines that make TSMC's most advanced chips possible in the first place. Pair that with NVIDIA, which I also own, and the chain is hard to miss: ASML supplies TSMC, TSMC manufactures for NVIDIA, and NVIDIA's chips are what every AI datacenter is racing to secure. Companies like these have become so central to the technology arms race that they're starting to feel less like ordinary stock picks and more like geopolitical pawns — Taiwan alone produces the overwhelming majority of the world's most advanced chips, which is exactly the point. I hold NVIDIA and ASML; my girlfriend holds TSMC. Between the two of us, we're thoroughly overexposed to semiconductors and AI — though that's partly because the growth has been genuinely stellar, not just hype. These are the previous generation's 'must-haves,' now priced accordingly. Still a buy from here? You decide."
  },

  {
    slug: "airbus",
    name: "Airbus SE",
    ticker: "Euronext Paris: AIR / OTC ADR: EADSY",
    sector: "Commercial Aircraft Manufacturing",
    industry: "Industrials",
    subIndustry: "Commercial Aircraft Manufacturing",
    tags: ["Duopoly", "Geopolitically Critical"],
    dateFeatured: "2026-08-23",
    price: "€194.28",
    score: "7 / 14",
    martinero: 59,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 6.0, prior: 5.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "9M 2026", growth: 6.8 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "One half of the commercial-aircraft duopoly. The nine months to September 2026 showed revenue up 7% and a record backlog of 9,310 aircraft, though Q3 profit fell on lower deliveries. Margins stay thin and FCF is negative year to date, with full-year guidance unchanged.",
    file: "companies/airbus.html",
    personalNote: "I filled out the papers for a pilot academy early in my studies — never sent them. Airbus and Boeing run something close to a duopoly, just over 70% of the commercial aircraft market between them, and Airbus's own backlog runs past 9,200 aircraft — over a decade of production already locked in. Does that make it a good investment? Not automatically — a duopoly helps, but Boeing's own execution problems show it can still burn one of the two members. On new entrants: China's COMAC is the real one to watch, already flying commercially and just made its first international flight, though it's still years from EU/US certification. Brazil's Embraer plays a real but smaller game in regional jets. Canada's actually out of it entirely now — Bombardier sold its whole commercial jet program to Airbus back in 2018."
  },

  {
    slug: "intuitive-surgical",
    name: "Intuitive Surgical, Inc.",
    ticker: "NASDAQ: ISRG",
    sector: "Surgical Robotics",
    industry: "MedTech",
    subIndustry: "Surgical Robotics",
    tags: ["Near-Monopoly", "Robotics"],
    dateFeatured: "2026-08-24",
    price: "$443.59",
    score: "10 / 14",
    martinero: 76,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 20.6, prior: 17.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 21.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Two-decade near-monopoly in robotic surgery: 60%+ share, a recurring-revenue model and one of the highest scorecards on this site. Q3 2026 revenue rose 22% to $3.05B with 546 da Vinci placements, though reported EPS was cut by a $450M antitrust settlement charge. Clears growth, margin, ROIC, balance-sheet and valuation bars; the misses are EBIT/FCF growth during the 2023-24 capacity build and no founder-anchored ownership, and 2025-26 brings the first real FDA-cleared rivals.",
    file: "companies/intuitive-surgical.html",
    personalNote: "I used to own a robotics ETF that did reasonably well, but I prefer picking my own stocks — and robotics is a sector I believe will only become more relevant, even without deep technical knowledge of it. Intuitive Surgical is how I'd want to express that belief: instead of the cyclical, lower-margin world of industrial robot makers like FANUC or Yaskawa, it's a near-monopoly in one defensible niche — robotic surgery — with a recurring-revenue model built around every da Vinci system placed. For two decades it had the operating room to itself; 2025-26 is the first year real rivals — Medtronic, J&J — show up. It's also just been through a real de-rating, from a P/E in the 70s-80s down to the low 40s — could this be a good buying moment?"
  },

  {
    slug: "dfds",
    name: "DFDS A/S",
    ticker: "Nasdaq Copenhagen: DFDS",
    sector: "Ferry & Freight Shipping",
    industry: "Industrials",
    subIndustry: "Ferry & Freight Shipping",
    tags: [],
    dateFeatured: "2026-08-24",
    price: "DKK 155.30",
    score: "5 / 14",
    martinero: 46,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 4.0, prior: 9.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 6.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Northern Europe's largest integrated ferry and logistics operator, but a rough scorecard: EBIT margin fell from 9.2% to under 1% between FY2022 and FY2025. Q3 2026 revenue rose 6% to DKK 8.8bn and EBIT rose 28% to DKK 685m, with guidance raised again for revenue and free cash flow (EBIT unchanged). It clears market share, valuation-vs-history, share count and foundation ownership, but misses growth, margin, ROIC and leverage, and the Turkey-linked units still drag.",
    file: "companies/dfds.html",
    personalNote: "DFDS isn't a classic growth stock — a regular year sees single-digit organic revenue growth; the bigger 2021-22 jumps were mostly a COVID rebound and acquisitions. I grew up sailing most summer weekends — my family loves everything maritime, and there was something nice as a kid about dreaming where those ships were headed. DFDS is Northern Europe's largest ferry and logistics operator, still 40%-controlled by the Lauritzen Fonden foundation. I assumed shipping returns would be gradual, not dramatic — sailing, not space travel — but the stock fell roughly 70% over four years as margins collapsed, and even last quarter's sharp EBIT rebound came off a thin base, still under the FY2022 peak margin. Dividends stayed suspended, but buybacks never stopped — a possible positive signal. The shares have already rallied off the bottom, so this may no longer be clearly cheap — is there still a case for modest, patient returns here?"
  },

  {
    slug: "schneider-electric",
    name: "Schneider Electric S.E.",
    ticker: "Euronext Paris: SU",
    sector: "Energy Management & Industrial Automation",
    industry: "Industrials",
    subIndustry: "Electrification & Automation",
    tags: [],
    dateFeatured: "2026-08-25",
    price: "€243.45",
    score: "5 / 14",
    martinero: 62,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 5.2, prior: 6.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 17.9 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A genuinely excellent, well-run French industrial: #1 on Gartner's supply chain ranking for ten straight years and central to AI data-center demand and grid electrification. Q3 2026 revenue was a record EUR 11.5bn (+17.9% reported, +16.9% organic) and the 2026 target was upgraded again, but the scorecard stays low because of growth bars, a fragmented market and a still-full multiple. The pending $23.7B PTC acquisition would add leverage; shares fell about 10% on the Oct 5 announcement.",
    file: "companies/schneider-electric.html",
    personalNote: "Schneider Electric has been on my watch list for almost two years, and I think it's one of the stars of European companies — Gartner's #1 supply chain ten years running, twice named World's Most Sustainable Company. The electrification and renewables thesis checks out: it's genuinely at the center of grid modernization and the AI-driven data-center buildout, with H1 2026 organic revenue growth accelerating to 14%. But I want to be honest about timing — today's P/E of ~35x sits well above Schneider's own five-year average of ~28x, so this isn't a classic 'wait for a dip' entry, and it competes in a genuinely crowded field against Siemens, ABB, Eaton and Legrand rather than holding any kind of monopoly. Net debt has also crept up funding recent acquisitions. None of that changes the long-term story — it's more a question of whether I buy the quality now at a premium, or wait for a better entry point."
  },

  {
    slug: "apple",
    name: "Apple Inc.",
    ticker: "NASDAQ: AAPL",
    sector: "Consumer Hardware & Digital Services",
    industry: "Technology",
    subIndustry: "Consumer Hardware & Digital Services",
    tags: ["Magnificent Seven"],
    dateFeatured: "2026-08-20",
    price: "$349.51",
    score: "9 / 14",
    martinero: 62,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 15.1, prior: 6.4 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q4 FY2026 (Sep 2026)", growth: 12.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Extraordinary quality, mature growth. A 33% operating margin, a ROIC-WACC spread few companies can match, and a net-cash balance sheet despite hundreds of billions in buybacks. FY2026 (Sep) revenue was $478.8B, with Q4 up 12%, and FCF conversion is now above the bar. What holds the score back: revenue has compounded at just 3.3% a year over FY2021-25, FCF hasn't grown much over that span, and the stock trades at about 39x earnings against a 31x own average. This framework's heavy growth weighting catches a mature mega-cap exactly as designed.",
    file: "companies/apple.html",
    personalNote: "Apple's probably the most obvious 'everyone already owns this' stock on this list, but running it through the same checklist as everything else here was still worth doing. The operating numbers are genuinely exceptional — a 32% margin, a ROIC-WACC spread most companies can't touch, and a net-cash balance sheet even after Apple's spent hundreds of billions buying back stock. What the checklist makes hard to ignore is that revenue has barely grown in five years and free cash flow hasn't grown at all, even as the stock itself has kept compounding at a healthy clip. That's not really an 'undervalued' story — the market already prices in the quality — it's more a question of whether I'm comfortable paying up for a wonderful, slow-growing business, or whether that capital is better spent finding the next thing still early in its growth curve."
  },

  {
    slug: "alphabet",
    name: "Alphabet Inc.",
    ticker: "NASDAQ: GOOGL / GOOG",
    sector: "Internet Search, Advertising & Cloud",
    industry: "Technology",
    subIndustry: "Internet Search & Cloud Computing",
    tags: ["Magnificent Seven", "Near-Monopoly"],
    dateFeatured: "2026-08-21",
    price: "$295.77",
    score: "9 / 14",
    martinero: 73,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 15.1, prior: 13.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 24.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A near-monopoly in global search (about 89-90% share) with founder voting control and a trailing P/E well below its own five-year average. Q3 2026 revenue was $127.6B (+25%), operating income $40.6B (31.8% margin) and Google Cloud grew 103%, but capex of about $51B left free cash flow negative and FY2026 capex guidance rose to $195-205B. Clears margin, market position, ROIC, balance sheet, valuation, share count and founder ownership; misses growth, FCF growth, FCF conversion and capex intensity.",
    file: "companies/alphabet.html",
    personalNote: "Alphabet is the one on this list where the checklist and my gut actually agree for once. A near-monopoly in search, founders who still control the votes even after selling down most of their economic stake, and — this is the part that surprised me — a P/E that's actually below its own five-year average, because the market spent years worried ChatGPT would eat Google's lunch. Meanwhile Google Cloud is growing 82% a year and the core ad business hasn't missed a step. The honest complication is the AI capex ramp: it's eating free cash flow and pushing capex intensity well past what I'd normally call asset-light, and I don't think anyone — including Alphabet — really knows yet when that spending levels off. I like the setup, but I'm watching the capex trajectory closely before adding."
  },

  {
    slug: "amazon",
    name: "Amazon.com, Inc.",
    ticker: "NASDAQ: AMZN",
    sector: "E-Commerce, Cloud Computing & Logistics",
    industry: "Consumer Discretionary",
    subIndustry: "E-Commerce & Cloud Infrastructure",
    tags: ["Magnificent Seven"],
    dateFeatured: "2026-08-24",
    price: "$266.66",
    score: "8 / 14",
    martinero: 61,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 12.4, prior: 11.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 12.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A commanding #1 in US e-commerce (about 35.7% share, about 6x Walmart) with a dominant cloud business: AWS grew 39% in Q3 2026 to $46.0B at roughly a 39% margin. Q3 revenue was $201.9B (+12%, about +16% adjusted for the Prime Day shift into Q2) and operating income a record $28.1B (13.9% margin). The drag is the AI infrastructure buildout (about $220B of 2026 capex), which keeps capex intensity, FCF conversion and ROIC/WACC below this framework's bars. Clears market share, concentration, net debt/EBITDA, valuation, share count and founder ownership; misses growth, margin, FCF growth, ROIC/WACC, FCF conversion and capex intensity.",
    file: "companies/amazon.html",
    personalNote: "Amazon is the trickiest one on this list to score honestly, because the two halves of the business pull in different directions. AWS on its own would ace this checklist — dominant, high-margin, growing 37% a year — but it's bolted onto a much thinner-margin retail business, so the consolidated numbers land in the middle. The part I take most seriously is that ROIC has actually dipped below WACC right now, and free cash flow is down 71% year-over-year, both driven by a genuinely enormous AI capex ramp ($131B in FY2025 alone). That's not a red flag in the sense of something being broken — it's a deliberate, disclosed bet on AWS/AI infrastructure — but it does mean I'm being asked to trust that the payoff shows up later, and I don't think anyone outside Amazon really knows yet when that is. Jeff Bezos is still selling down his stake gradually too, which I note without reading too much into it."
  },

  {
    slug: "catl",
    name: "Contemporary Amperex Technology Co., Limited (CATL)",
    ticker: "SZSE: 300750 · HKEX: 3750",
    sector: "EV Battery & Energy Storage Manufacturing",
    industry: "Industrials",
    subIndustry: "Batteries & Energy Storage",
    tags: ["Near-Monopoly", "Geopolitically Critical"],
    dateFeatured: "2026-08-27",
    price: "¥246.66",
    score: "11 / 14",
    martinero: 85,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 17.0, prior: -9.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 58.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's largest EV battery maker (about 39-40% global share) with a net cash balance sheet, founder ownership of about 23% and strong multi-year growth. Q3 2026 revenue rose 58.6% to ¥165.2B, but net profit grew only 14.5% to ¥21.3B and net margin fell to 12.9%, the lowest since Q1 2024, as costs outgrew revenue. The shares have de-rated sharply, trailing P/E is now about 20x against a 34.7x five-year average, and capex intensity stays heavy. FCF criteria remain N/A.",
    file: "companies/catl.html",
    personalNote: "I recently advised CATL to my girlfriend — we were probably a bit late to the show, buying well after the 2023 low, but I still believe in this company for the long run. Roughly 40% of the world's EV and grid-storage battery market, more than double its nearest rival, with revenue and profit both compounding above 30% a year since 2021 and a comfortably net-cash balance sheet. The honest complications: real export-control and sanctions-list risk as a China-domiciled company, and genuinely heavy capex from gigafactory buildout — this isn't an asset-light compounder. One worry I had going in was CATL getting squeezed by the brutal price war among Chinese EV makers, but its own margins have kept expanding right through that, which says a lot about its pricing power. Free cash flow wasn't reliably verifiable from public sources either, so two criteria are marked N/A rather than guessed at. Fundamentals look solid; the geopolitical and capex risks are the parts I still can't fully price."
  },

  {
    slug: "gsk",
    name: "GSK plc",
    ticker: "LON: GSK",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Pharmaceuticals & Vaccines",
    tags: ["GRANOLAS"],
    dateFeatured: "2026-08-28",
    price: "£18.32",
    score: "7 / 14",
    martinero: 64,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 4.1, prior: 3.6 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 4.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A well-run diversified pharma with category leadership in HIV (via majority-owned ViiV Healthcare) and shingles vaccines (Shingrix), a 28.5% ROIC well clear of its cost of capital, and moderate leverage. Q3 2026 revenue rose 4% reported (+5% at constant exchange rates), but reported operating profit fell on £328M of restructuring charges and Vaccines slipped 2%. Growth remains the weak spot: revenue, EBIT and free cash flow have all grown below this framework's bar since FY2021.",
    file: "companies/gsk.html",
    personalNote: "GSK is the first of the GRANOLAS I'm adding — Europe's answer to the Magnificent Seven, a set of large, steady, quality-compounder stocks. It's a good example of why I like this framework: the headline FY2022 net income of £15B looks amazing until you realize it's almost entirely a one-off accounting gain from spinning off Haleon, not real operating profit. Strip that out and what's left is a solid, unglamorous pharma business — genuine leadership in HIV treatment and the Shingrix shingles vaccine, strong returns on capital, manageable debt — but growth in the high single digits, not the double digits I usually look for. There's no founder or big insider holder here either, which is normal for a company this size but still something I note. Not a name I'd expect to double quickly, but a reasonable, fairly-priced compounder to own for the dividend and the steady cash generation."
  },

  {
    slug: "roche",
    name: "Roche Holding AG",
    ticker: "OTC: RHHBY (ADR) · SIX: ROG",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Pharmaceuticals & Diagnostics",
    tags: ["GRANOLAS", "Founder-Controlled"],
    dateFeatured: "2026-08-28",
    price: "$59.98",
    score: "8 / 14",
    martinero: 64,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 1.6, prior: 3.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026 (sales)", growth: 8.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Exceptional profitability (33% operating margin, 30.8% ROIC) and low leverage from the global #1 in in-vitro diagnostics and a top-3 oncology pharma franchise. Q3 2026 sales grew 7% at constant exchange rates and 8% in CHF, with nine-month sales of CHF 46.5B (+6% CER) and the 2026 outlook confirmed. The Hoffmann-Oeri family pool still controls about 45% of voting shares, while multi-year growth has been roughly flat since FY2021.",
    file: "companies/roche.html",
    personalNote: "Roche is the GRANOLAS name I find most interesting from a governance angle — a 130-year-old Swiss pharma giant where the founding Hoffmann-Oeri family still controls roughly 45% of the voting shares through a formal shareholder pool. That's genuinely rare at this scale, and it shows up in the numbers: a 33% operating margin and 30.8% ROIC are about as good as it gets anywhere on this site. The catch is growth — revenue has barely moved in four years as the COVID-testing boom in Diagnostics faded and older oncology blockbusters lost ground to biosimilars. The current price is also running a bit ahead of Roche's own recent valuation history, so I wouldn't call this a screaming bargain today. Still, a business this profitable and this durably family-aligned earns a place on my watchlist even without exciting growth."
  },

  {
    slug: "nestle",
    name: "Nestlé S.A.",
    ticker: "OTC: NSRGY (ADR) · SIX: NESN",
    sector: "Consumer Staples",
    industry: "Consumer Staples",
    subIndustry: "Packaged Foods & Beverages",
    tags: ["GRANOLAS"],
    dateFeatured: "2026-08-28",
    price: "$100.80",
    score: "5 / 14",
    martinero: 51,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: -2.0, prior: -1.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026 (sales)", growth: 5.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's largest food & beverage company by revenue, but the weakest scorecard in the GRANOLAS batch: revenue has declined for four straight years, operating margin has never reached this framework's 20% bar, and net debt/EBITDA is elevated. There are early signs of a volume-led recovery, with Q3 2026 organic growth of 4.0% (real internal growth 2.8%) and full-year guidance of 3-4% organic growth kept. The shares trade above their own FY21-25 average P/E despite the weak operating trend.",
    file: "companies/nestle.html",
    personalNote: "Nestlé is the honest miss in this batch — I went in expecting another steady, boring GRANOLAS compounder and came out with the weakest scorecard I've built so far. Revenue has actually shrunk for four straight years, and operating margin has sat stubbornly in the 15-17% range without ever clearing my 20% bar, which is a real structural gap, not a one-year blip like GSK's or Roche's distortions. What keeps me from writing it off entirely is the cash generation — free cash flow is up meaningfully since 2022, the share count keeps shrinking, and the first half of 2026 showed the clearest sign yet that the volume-led turnaround under the new CEO might actually be working. Leverage is the highest I've seen in this batch too, which is worth watching. This isn't a stock I'd rush into at nearly 18% above its own five-year average valuation while it's still proving the turnaround is real — but it's one I'll keep watching for the moment the numbers start confirming the story."
  },

  {
    slug: "novartis",
    name: "Novartis AG",
    ticker: "NYSE: NVS · SIX: NOVN",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Pharmaceuticals",
    tags: ["GRANOLAS"],
    dateFeatured: "2026-08-28",
    price: "$151.12",
    score: "8 / 14",
    martinero: 73,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 9.7, prior: 10.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 4.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Since the 2023 Sandoz spin-off, Novartis has the strongest scorecard in the GRANOLAS batch: operating margin of 33.5%, ROIC near 25%, and a share count down about 27% since FY2021. Q3 2026 sales grew 4% to $14.5B, and core operating income grew 11% with a 41.6% core margin. Reported operating income fell 59% on a $1.9B del-desiran impairment, and Entresto sales fell 38%. Full-year core operating income guidance was raised, but net debt rose to $37.4B after $16.7B of M&A, and the P/E (about 29x, estimated) is well above its own average.",
    file: "companies/novartis.html",
    personalNote: "Novartis is the pleasant surprise of this GRANOLAS batch — I expected another steady-but-unspectacular European pharma like GSK, and instead found the strongest scorecard I've built in weeks. The Sandoz spin-off in 2023 really did clean the business up: margins have jumped from the low 20s to the mid-30s, ROIC is nearly 25%, and they've bought back more than a quarter of the share count since 2021. The two big one-off gains — selling the old Roche stake back in 2021, then the Sandoz separation gain in 2023 — took some real digging to untangle and flag properly, since they distort both net income and the P/E chart if you're not careful. What keeps this from being an obvious buy for me is timing: Entresto, still one of their biggest products, just lost patent protection and sales are down about half year-over-year, and the stock has already re-rated a lot on the story I like, trading noticeably above its own recent average multiple. I want to see a couple more quarters of the growth drivers actually absorbing that Entresto hole before I'd feel good paying today's price for it."
  },

  {
    slug: "loreal",
    name: "L'Oréal S.A.",
    ticker: "EPA: OR · OTC: LRLCY (ADR)",
    sector: "Consumer Staples",
    industry: "Consumer Staples",
    subIndustry: "Beauty & Personal Care",
    tags: ["GRANOLAS", "Founder-Controlled"],
    dateFeatured: "2026-08-28",
    price: "€436.30",
    score: "8 / 14",
    martinero: 65,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 1.4, prior: 5.6 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 11.9 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's largest beauty company, anchored by about 34.8% Bettencourt Meyers family control and a clean financial record with no one-offs. Q3 2026 sales were €11.56B, up 11.9% reported and 7.7% adjusted like-for-like, with growth in every division and region, and nine-month sales were up 7.7% reported. Leverage is very low (0.19x net debt/EBITDA). After the post-Q3 rally the P/E (about 37x, estimated) is now slightly above its five-year average, so the entry-multiple criterion no longer counts as met, and growth still falls short of the 15% bar.",
    file: "companies/loreal.html",
    personalNote: "L'Oréal turned out to be the cleanest read of this whole GRANOLAS batch — no accounting gains to untangle, no writedowns to explain away, just five years of steady, if unspectacular, growth. What stands out to me is the ownership: the Bettencourt Meyers family still controls about 35% of the company, which is real, durable founder alignment at a scale most consumer companies this size simply don't have anymore. There's also a neat thread connecting back to Nestlé's dashboard in this same batch — Nestlé still owns roughly 20% of L'Oréal, a relationship going back to 1974, and the one-off gain I flagged on Nestlé's 2021 numbers was literally Nestlé selling part of this exact stake back to L'Oréal. The one thing holding this back from a higher score is that growth has just never cleared my usual bar, and ROIC sits just under 15% despite otherwise excellent capital discipline. Still, for a founder-anchored compounder trading slightly below its own five-year average multiple, this is one of the more straightforward, high-quality names I've looked at in a while."
  },

  {
    slug: "lvmh",
    name: "LVMH Moët Hennessy - Louis Vuitton",
    ticker: "EPA: MC · OTC: LVMUY (ADR)",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["GRANOLAS", "Founder-Controlled"],
    dateFeatured: "2026-08-28",
    price: "$86.37",
    score: "8 / 14",
    martinero: 61,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -4.6, prior: -1.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 1.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's largest luxury group by revenue, with the Arnault family holding about 50% of capital and 65.9% of voting rights. Q3 2026 revenue was €18.5B, up 1.2% reported and 1% organic, as Fashion & Leather Goods fell 5% organically on weaker China demand while the US, Europe and Japan grew. Revenue and margins are still below the FY2023 peak, and the 14th criterion (gross-margin stability) is not met. After the share price fell about 18% since August, the P/E (about 17x, estimated) sits roughly 36% below its own five-year average.",
    file: "companies/lvmh.html",
    personalNote: "LVMH is the batch's clearest lesson in separating a real cyclical slowdown from an accounting distortion — there's no one-off gain to flag here, just two straight years of declining revenue and margin compression as the global luxury boom of 2021-2023 normalized lower. What keeps me interested is what didn't change: this is still the undisputed #1 in luxury by a wide margin, leverage is comfortable, and the stock is trading about 22% below its own five-year average multiple, the biggest discount I've found in this whole batch. The ownership story is also unlike anything else here — Bernard Arnault and family crossed 50% of the company's capital and hold nearly 66% of the voting rights, which is about as direct as founder control gets at this scale. H1 2026 gave the first real hint of stabilization, with organic growth turning positive and accelerating through the second quarter even as currency effects kept the reported numbers negative. I'd want to see that organic recovery hold for another quarter or two, especially in the Fashion & Leather Goods division, before treating this as a confirmed turn rather than a cheaper entry into an ongoing downcycle."
  },

  {
    slug: "astrazeneca",
    name: "AstraZeneca PLC",
    ticker: "NYSE: AZN · LSE: AZN (primary)",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Pharmaceuticals",
    tags: ["GRANOLAS"],
    dateFeatured: "2026-08-28",
    price: "$186.65",
    score: "10 / 14",
    martinero: 78,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 8.5, prior: 18.1 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 6.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "AstraZeneca's Q3 2026 revenue rose 7% to $16.2B (9M $46.9B, +8% reported, +7% at constant exchange rates). Reported operating profit rose 22% to $4.39B, and Core EPS was $2.79 (+19% CER). Management reconfirmed FY2026 guidance and its $80B-by-2030 ambition. The shares trade at about 26x trailing earnings against a 39x FY22-25 average. 10 of 14 criteria met.",
    file: "companies/astrazeneca.html",
    personalNote: "AstraZeneca turned into the most rewarding puzzle of this whole GRANOLAS batch. My first pass at the numbers looked almost broken — a P/E of 1625x in 2021 and net income of basically zero that same year — until I traced it back to the Alexion acquisition and realized the entire income statement that year was loaded with one-off deal charges, not a real operating problem. Once I rebuilt the growth rates from a cleaner 2022 base, this turned into the strongest scorecard I've built in this entire batch: margins expanding every year since, ROIC comfortably above cost of capital, leverage cut by more than two-thirds, and Oncology growing into a genuine #2 global franchise behind Merck. What really caught my attention is the valuation — at 24x earnings against a recent average north of 30x, this is trading at the widest discount to its own history I've found in any GRANOLAS name so far, which is unusual for a company executing this well. The honest caveats: there's no founder or controlling family here, growth still falls a bit short of my usual bars even after adjusting for the distortion, and the July 2026 Phase III miss on Wainua is a reminder that pipeline risk never fully goes away in this industry. Still, this is the batch's biggest positive surprise for me."
  },

  {
    slug: "sap",
    name: "SAP SE",
    ticker: "FWB (Xetra): SAP · NYSE: SAP (ADS)",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Enterprise Software",
    tags: ["GRANOLAS", "Founder-Influenced"],
    dateFeatured: "2026-08-28",
    price: "$234.90",
    score: "10 / 14",
    martinero: 70,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 7.6, prior: 9.6 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 13.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "SAP's Q3 2026 revenue rose 13% to EUR 10.27B, its first quarter above EUR 10B. Cloud revenue grew 26% to EUR 6.67B and current cloud backlog rose 28% to EUR 24.1B, with non-IFRS operating profit up 18%. SAP now expects 2026 cloud revenue towards the upper end of its range and has bought back about EUR 4.2B of a EUR 10B programme. Trades at about 29x trailing earnings against a 34x ex-FY24 average. 10 of 14 criteria met.",
    file: "companies/sap.html",
    personalNote: "SAP quietly turned into one of the best all-around scorecards I've built in this entire GRANOLAS batch, and I didn't expect that going in — I had it filed mentally as 'steady enterprise software, nothing dramatic.' Instead I found a company with a genuine net cash balance sheet, margins expanding every single year to a record 28%, and ROIC comfortably above what I'd estimate its cost of capital to be. The one thing that needed real digging was 2024: net income collapsed and the P/E briefly hit 88x, which looked alarming until I traced it to a disclosed €3.1 billion restructuring charge tied to their AI transformation push — a real cost, but a one-time one, sitting below the line where operating income actually grew. Once I excluded that year from the valuation average, the stock is trading at a real discount to its own recent history, which is not something I expected to find in a name that's up double digits annually over five years. I also liked finding that Hasso Plattner, one of the original 1972 founders, still holds a real stake and an active board role — it's a much smaller percentage than LVMH's or L'Oréal's founder families, but it's genuine, ongoing skin in the game from someone who built the company. My main hesitation is that growth, while clearly strong and cloud-led, still hasn't crossed my usual 15% bar on any of the three growth measures — this is a high-quality compounder, not a hypergrowth story."
  },

  {
    slug: "sanofi",
    name: "Sanofi",
    ticker: "EPA: SAN · NASDAQ: SNY (ADS)",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Pharmaceuticals",
    tags: ["GRANOLAS"],
    dateFeatured: "2026-08-28",
    price: "$48.12",
    score: "7 / 14",
    martinero: 52,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 5.4, prior: 7.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 16.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Sanofi's Q3 2026 net sales rose 16.2% (14.3% at constant exchange rates) to EUR 14.44B, with Dupixent up 34.8% to EUR 5.7B. Business EPS was EUR 3.55 (+19.6% CER), and IFRS net income rose 7.8% to EUR 3.02B. Management upgraded FY2026 guidance to low-teens sales growth and mid-teens business EPS growth at constant rates. Net debt was EUR 12.2B at 30 September. 7 of 14 criteria met.",
    file: "companies/sanofi.html",
    personalNote: "Sanofi is the batch's reality check — after AstraZeneca and SAP both turned into pleasant surprises, this one reminded me that not every GRANOLAS name is a hidden gem. The honest story here is a return-on-capital problem: ROIC has been stuck in the high single digits for five straight years, never getting close to my usual bar, and it's not explained away by any one-off charge — it's just a genuinely lower-return business than the other pharma names in this batch. I did find two real distortions worth flagging: 2022's margins were flattered by Regeneron stake-sale gains, and 2025's net income got a real boost from selling the Opella consumer health business, which is worth remembering if the headline numbers look better than they are. What keeps me from writing this off completely is Dupixent — crossing €5 billion in quarterly sales for the first time is a genuinely big deal, and the buyback funded by the Opella proceeds has meaningfully shrunk the share count. But at nearly 30% above its own recent average multiple for a business growing this slowly, I don't see the value case here right now — this is one I'd want to see re-rate lower, or the returns genuinely improve, before getting interested."
  },

  {
    slug: "crwd",
    name: "CrowdStrike Holdings",
    ticker: "NASDAQ: CRWD",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Cybersecurity",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-28",
    price: "$263.13",
    score: "5 / 14",
    martinero: 53,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 21.7, prior: 29.4 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 FY2027", growth: 28.3 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "CrowdStrike has grown revenue +34.9% a year over FY2022-26, never below +21% in any year, funded by strong free cash flow (27-32% margin every year) rather than GAAP profit. Q3 FY2027 revenue rose 28.3% with record net new ARR of $419M, GAAP operating income was almost breakeven, and the company agreed to buy Zscaler for about $43.9B in shares. The balance sheet holds $4.54B of net cash, but the stock trades at about 151x trailing free cash flow, roughly double its own 5-year average.",
    file: "companies/crwd.html",
    personalNote: "CrowdStrike is the first name where this framework's limits really showed up. By GAAP the picture looks rough — never once profitable at the operating-income line in five years — but free cash flow tells a completely different story: 27-32% margins every single year, growing almost 30% annually, funding a debt-free balance sheet with $4.4 billion in net cash. That gap is just what a hyper-growth SaaS business with heavy stock-based comp looks like, and I don't think the low binary score here should be read as 'weak company' — it's 'wrong yardstick for this particular shape of business.' What actually gives me pause is entirely about price and timing: the stock popped 20% in a single day right before I built this, on a genuinely excellent quarter, which means today's multiple (145x P/FCF, about double its own history) reflects a lot of very recent enthusiasm. I'd want to see this settle before getting interested at these levels, not because the business is bad, but because I'd rather not pay for a one-day pop."
  },

  {
    slug: "panw",
    name: "Palo Alto Networks",
    ticker: "NASDAQ: PANW",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Cybersecurity",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$343.32",
    score: "9 / 14",
    martinero: 79,
    momentum: { status: "accelerating", recent: 24.5, prior: 14.9 },
    quarterYoY: { period: "Q1 FY2027", growth: 39.2 },
    blurb: "The strongest scorecard in this AI/SaaS batch (9/14 met), with real GAAP operating profit since FY2023. Q1 FY2027 revenue grew 39% to $3.44B and Next-Gen Security ARR grew 66% to $9.73B, FY2027 revenue guidance was raised to $14.52-14.57B, and the company agreed to buy Applied Compute for $4.5B in stock. GAAP operating margin is only about 3% after the $25B CyberArk deal, the stock is $343.32, and P/FCF is still about twice its own 5-year average with share count up about 40%.",
    file: "companies/panw.html",
    personalNote: "Palo Alto Networks is the flip side of CrowdStrike in this batch — a real, mature GAAP earner rather than a pure cash-flow story, and it shows in the score: 8/13 versus CRWD's 4/13. What holds it back isn't business quality, it's price and dilution. The stock has essentially tripled since April on a mix of genuine AI-security demand and a broad cybersecurity re-rating, and CyberArk added 112 million new shares on top of ordinary stock comp. I like the direction of this business a lot — CEO Nikesh Arora has actually been buying shares in the open market rather than selling, which is the opposite signal from what I usually see — but I'd rather wait for the CyberArk integration dust to settle and the multiple to cool off than chase it at 2.6x its own historical valuation."
  },

  {
    slug: "zs",
    name: "Zscaler",
    ticker: "NASDAQ: ZS",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Cybersecurity",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$293.71",
    score: "6 / 14",
    martinero: 56,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 25.4, prior: 23.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q1 FY2027", growth: 20.5 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "CrowdStrike agreed on 23 November 2026 to acquire Zscaler in an all-stock deal (1.135 CRWD shares per ZS share, about $43.9B enterprise value), expected to close in the second half of CrowdStrike's fiscal 2028, subject to shareholder and regulatory approval. Q1 FY2027 revenue grew 20% to $949M and ARR 21% to $3.88B, with a GAAP operating margin of -3.5%; guidance has been withdrawn. After the jump to $293.71 the stock trades at about 56x free cash flow, in line with its five-year average rather than well below it.",
    file: "companies/zs.html",
    personalNote: "Zscaler is the one in this batch where the price and the business seem to be telling different stories. The fundamentals are steadily converging on GAAP profitability — five years running of narrowing losses is not a fluke — and free cash flow has been compounding faster than revenue. Meanwhile the stock is down almost a third over the past year. Some of that is a genuine growth deceleration (management itself guided FY2027 ARR growth down to 16-17%), so I don't think it's simply 'the market is wrong.' But a 35% founder stake and a P/FCF multiple sitting at a third of its own five-year average is a combination I don't see very often, and it's enough to put this one on my watchlist for a closer look rather than filing it away next to CrowdStrike.",
    noteUpdate: "On 23 Nov 2026 CrowdStrike agreed to acquire Zscaler in an all-stock deal (1.135 CRWD shares per ZS share), and Zscaler withdrew its guidance. Q1 FY2027 revenue was $949M (+20%) and ARR $3.88B (+21%). At $293.71 the stock trades at about 56x free cash flow, in line with its FY22-26 average, so the valuation gap described above has closed. The Martinero Index is 56."
  },

  {
    slug: "ddog",
    name: "Datadog",
    ticker: "NASDAQ: DDOG",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Observability & Monitoring",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$156.67",
    score: "8 / 14",
    martinero: 71,
    momentum: { status: "accelerating", recent: 28.0, prior: 25.8 },
    quarterYoY: { period: "Q3 2026", growth: 35.2 },
    blurb: "Datadog posted Q3 2026 revenue of $1.197B (+35% YoY, well above its $1.135-1.145B guide), GAAP operating income of $75M and free cash flow of $251M. It remains a six-time Gartner Magic Quadrant Leader in observability, with strong free cash flow (+37.9% CAGR) and a $3.9B net cash position. The stock sold off after the Nov 4 report on flat Q4 guidance and lower usage from its largest AI customer, and at $156.67 it is about 34% below late August and roughly 46x TTM free cash flow, well under its own 86x average. GAAP profitability is still thin and share dilution continues.",
    file: "companies/ddog.html",
    personalNote: "Datadog is an interesting case because the market-position story is genuinely the best in this batch — six years running as the Gartner-recognized Observability leader is not a small thing — but the profit-and-loss statement refuses to settle into a trend. It's not deteriorating, it's just bouncing around zero year after year, which makes we wonder whether that's really a temporary phase or closer to where this business structurally sits given how competitive and price-sensitive observability tooling has become. The August drop on a single large customer trimming usage is the kind of thing I'd want to watch resolve over a couple more quarters before getting more constructive — not because the business is broken, but because it's a reminder that even a 33,000-customer SaaS company can still have concentration risk hiding in the guidance language.",
    noteUpdate: "Q3 2026 is in: revenue $1.197B (+35%), well above guidance, with GAAP operating income of $75M and free cash flow of $251M. The shares fell after the 4 Nov report on flat Q4 guidance and lower usage from its largest AI customer. The Martinero Index is 71.",
  },

  {
    slug: "snow",
    name: "Snowflake",
    ticker: "NYSE: SNOW",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Data Cloud & Analytics",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$303.62",
    score: "7 / 14",
    martinero: 61,
    momentum: { status: "steady", recent: 28.9, prior: 29.2 },
    quarterYoY: { period: "Q3 FY2027", growth: 43.1 },
    blurb: "Snowflake's growth has accelerated for four straight quarters: Q3 FY2027 revenue rose 43% to $1.74B, product revenue rose 45%, and FY27 product revenue guidance was raised to $6.232B. It is still loss-making on a GAAP basis (-30.6% operating margin in FY2026, narrowing to -12.9% in Q3), insider ownership is just 2.4%, and private rival Databricks overtook it in ARR in early 2026. At $303.62 the stock trades at about 87x free cash flow, in the upper half of its 59-97x year-end range excluding the FY2022 outlier.",
    file: "companies/snow.html",
    personalNote: "Snowflake is the toughest read in this batch for me. The growth numbers are genuinely excellent — 40% revenue CAGR, 86% FCF CAGR — but the GAAP losses aren't shrinking in dollar terms even as the margin percentage improves, and Databricks overtaking it in ARR is the kind of competitive shift I don't want to wave away as noise. I don't think this is a broken business by any means, but between the deepest losses in this batch, the thinnest insider ownership, and a well-funded private competitor now growing faster, this is one I'd want to see the FY2027 numbers on before getting more constructive. The valuation isn't demanding me to rush in either way — it's sitting in the middle of its own recent range, not screaming cheap or expensive.",
    noteUpdate: "Q3 FY2027 is in: revenue $1.74B (+43%), GAAP operating margin -12.9%, and FY27 product revenue guidance raised to $6.232B. The stock is near $303.62, about 87x free cash flow. The Martinero Index is 61.",
  },

  {
    slug: "aramco",
    name: "Saudi Aramco (Saudi Arabian Oil Company)",
    ticker: "Tadawul: 2222",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["State-Owned", "Geopolitically Critical"],
    dateFeatured: "2026-08-28",
    price: "SAR 26.74",
    score: "7 / 14",
    martinero: 50,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -7.2, prior: -2.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 26.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The world's largest crude producer and one of its most profitable companies: a 44% FY2025 operating margin, 20.8% ROIC against about 8.3% WACC, and gearing of just 5.5%. Q3 2026 revenue rose 26% to $140.5B and adjusted net income rose 9% to $31.2B, with a Q3 base dividend of $21.9B (+3.5%), all in a Hormuz-disruption supply crisis that is an outlier rather than a new baseline. Revenue, EBIT and FCF are still flat to down since FY2021, capex is high, and the Saudi state owns about 90%.",
    file: "companies/aramco.html",
    personalNote: "Aramco is a strange one to hold up against the rest of this list — it's not a growth story, it's not founder-led, and its profits are currently juiced by a geopolitical event I'd rather not see continue. But strip all that away and what's left is genuinely the most profitable, least levered business on this entire site: a 44% operating margin, ROIC miles above its cost of capital, and almost no net debt. The dividend yield (over 5%) is real income, backed by a state that has every incentive to keep paying it. What keeps me cautious is growth — revenue and free cash flow have barely moved since 2021, and long-term I'd want to see how Aramco navigates the energy transition, since this isn't a business I'd want to hold for 20 years on autopilot. Right now feels like buying deep, reliable cash flow at a fair price, not buying compounding growth — worth remembering which of those two things I'm actually getting."
  },

  {
    slug: "app",
    name: "AppLovin",
    ticker: "NASDAQ: APP",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Mobile App-Install / AI Ad-Tech Platform",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$348.29",
    score: "13 / 14",
    martinero: 90,
    momentum: { status: "decelerating", recent: 70.2, prior: 75.0 },
    quarterYoY: { period: "Q3 2026", growth: 55.5 },
    blurb: "AppLovin is a pure AI ad-tech platform (AXON) after divesting its apps business in June 2025, meeting 13 of 14 criteria (Martinero Index 90) with a 77.8% TTM operating margin and 138% ROIC against a 17.6% WACC. Q3 2026 revenue rose 55.5% to $2.18B and GAAP net income 72% to $1.44B, beating guidance, and the stock rebounded about 31% the day after the print. It still trades about 48% below its FY2025 close of $673.82, and the Muddy Waters allegations and the reported SEC inquiry remain unresolved. The lone scorecard miss is market concentration.",
    file: "companies/app.html",
    personalNote: "AppLovin has one of the highest scores I've ever put on this site, and that number alone makes me want to slow down rather than get excited. This one genuinely could go both ways, and I think it's worth being honest about both sides rather than picking one. The bull case is real: a 53% drop from the FY2025 peak looks a lot more like sentiment and noise than a fundamentals problem — Q2 2026 EBITDA and net income both beat and grew 58% and 55% respectively, the stock fell mainly on the CEO's 'lumpy timing' comments rather than an actual miss, and today's valuation sits below AppLovin's own two-year average. If AXON's edge is real and durable, that's the kind of gap between price and business quality I'd normally want to lean into. But the bear case is just as real. The economics are extraordinary — software-platform margins on what used to be a lower-margin mobile ad business — but that's only true because AppLovin sold off half the company in mid-2025, so I'm judging a two-year-old version of this business against a 14-criteria framework built for companies with a much longer track record. The stock has round-tripped hard: up roughly 7x from its 2022 low to its 2025 peak, then down more than half from that peak into today. And the Muddy Waters allegations aren't resolved — if Foroughi's independent review finds real ToS violations with Meta, Google or TikTok, that's a risk to AXON's actual data pipeline, not just a PR headache. So: could be a fun, genuinely mispriced opportunity, could also be a value trap dressed up as one. I want to watch how the next couple of quarters land and how that independent review resolves before treating a 12/13 score as anything close to a sure thing.",
    noteUpdate: "Q3 2026 is in: revenue $2.18B (+55.5%, about $100M above the top of guidance), GAAP net income $1.44B (+72%), adjusted EBITDA $1.84B (84% margin). Q4 guide is revenue $2.365-2.395B. The score is now 13 of 14 criteria (market concentration is the one miss), and the shares rose about 31% the day after the print. The Muddy Waters allegations and the reported SEC inquiry remain unresolved.",
  },

  {
    slug: "crm",
    name: "Salesforce",
    ticker: "NYSE: CRM",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "CRM / Core Enterprise SaaS",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$156.67",
    score: "10 / 14",
    martinero: 80,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 9.6, prior: 8.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 FY2027", growth: 13.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The clearest 'core enterprise OS' name on this site: #1 in global CRM for 13 straight years with roughly 4x the share of its nearest rival, and margins up from 2.07% in FY2022 to 21.47% in FY2026 (before restructuring charges). Q3 FY2027 revenue grew 13.4% to $11.63B (about 8.8% without Informatica), but free cash flow fell 33% and a soft Q4 guide helped push the stock to $156.67, about 42% below its 52-week high. It trades at 14.1x trailing P/E (about 22x excluding investment gains) versus a 76.0x own-history average, with revenue growth, ROIC and 2.67x net debt/EBITDA holding the score back.",
    file: "companies/crm.html",
    personalNote: "Salesforce is the steady, unglamorous complement to the AI story on this site so far — no single quarter of dramatic AI-native growth, just a genuinely dominant, 27-year-old market leader that's finally converting Agentforce into real dollars while margins have marched upward for five straight years without a stumble. What I like: this is about as close to a durable moat as software gets, and the valuation is the cheapest relative to its own history of anything I've covered. What gives me pause: the $25B debt-funded buyback is a real trade-off, not free money, and I want to see net debt actually come back down rather than just admire the buyback math. Growth has also cooled to a level that's healthy for a $200B company but doesn't clear my own bar — that's normal maturation, not a red flag, but it means this is more of a 'compounds steadily while I wait' name than a high-conviction re-rating story."
  },

  {
    slug: "now",
    name: "ServiceNow",
    ticker: "NYSE: NOW",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "IT Workflow / Core Enterprise SaaS",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-08-29",
    price: "$87.61",
    score: "11 / 14",
    martinero: 77,
    momentum: { status: "steady", recent: 20.9, prior: 22.4 },
    quarterYoY: { period: "Q3 2026", growth: 20.5 },
    blurb: "Dominant IT-workflow platform with about 44% of the ITSM market, 11/14 criteria met and a Martinero Index of 77. Q3 2026 revenue was a record $4.11B (+20.5% YoY), GAAP operating margin fell to 9.4% on acquisition amortization and stock comp, and ROIC is now below WACC. Full-year subscription guidance and the free-cash-flow margin target were raised. The shares fell 27% on Oct 29 on a slower Q4 cRPO guide (18.5%) and AI-disruption fears, and are down about 46% over 52 weeks at $87.61 (63x trailing P/E, 19.3x forward, PEG 0.79).",
    file: "companies/now.html",
    personalNote: "ServiceNow is the one I actually own — and the one where I walked straight into the exact trap this dashboard now flags for everyone else. I bought in on the growth story: five years of 20%+ revenue growth, accelerating rather than decelerating, real booked AI contract value rather than a projection. All of that is still true and still good. What I didn't weigh carefully enough going in was valuation — the 'Met' checkmark on entry multiple here means 90.4x is cheaper than ServiceNow's own unusually rich history, not that it's cheap outright, and a PEG north of 4x on trailing growth says the same thing more bluntly. I'm not selling. I still believe in the business, and I'd rather ride out a multiple correction — if one comes — than sell a company I think is genuinely well run. But if you're scanning this dashboard and reading 'Met' as 'cheap,' don't — I made close to that exact mistake myself, and I'd rather you learn it from my dashboard than from your own portfolio.",
    noteUpdate: "January 2027: I have since sold my ServiceNow shares. I still believe in the company and plan to buy it again. The valuation lesson above still stands. Q3 2026 is in: revenue $4.11B (+20.5%). The shares fell about 27% on 29 Oct on a slower Q4 cRPO guide (18.5%) and AI-disruption fears, and the stock now sits near $87.61 at about 63x trailing earnings and 19x forward (PEG about 0.8). ROIC (8.5%) is now below the cost of capital (9.0%), so the Martinero Index is 77, down from 79.",
  },

  {
    slug: "baba",
    name: "Alibaba",
    ticker: "NYSE: BABA",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "China E-Commerce / Cloud Platform",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$81.08",
    score: "4 / 14",
    martinero: 43,
    momentum: { status: "decelerating", recent: 2.8, prior: 5.8 },
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 9.6 },
    blurb: "Alibaba still has a weak scorecard, 4/14 criteria met and Martinero Index 43, but the Sep 2026 quarter showed real improvement. Revenue rose 9.6% YoY, AI cloud grew 53%, and GAAP operating margin recovered to 10.7% from a 1.0% trough in March as quick-commerce losses narrowed. Capex jumped 60% (¥50.5B in the quarter), keeping TTM free cash flow negative (-$13.5B). Net cash is $23.9B, helped by an HK$80B share placing, and the shares are down about 49% over 52 weeks to $81.08 (PEG 0.35).",
    file: "companies/baba.html",
    personalNote: "Alibaba is the hardest scorecard I've had to sit with on this site, because the number (31) looks like a broken business and the reality is a lot messier than that. Two things are doing basically all the damage: a subsidy war Alibaba chose to fight, and an AI capex ramp every hyperscaler is running through right now. Neither is a sign the core business is failing — quarterly operating margin already bounced off its March 2026 low (1.01% to 7.29%) — but neither has fully resolved either, and I don't know yet whether management can dial the subsidy spend back without just handing share back to Meituan and JD. What keeps me interested despite the ugly number: net cash balance sheet, a shrinking share count even through this mess, and a PEG of 0.44 that says the market is pricing in less growth than analysts still expect. What keeps me cautious: real, multi-way competition in a market that used to be Alibaba's alone, plus the structural China-ADR considerations that don't apply to anything else in this batch. I'd want to see two more quarters of margin recovery before treating this as a value opportunity rather than a business genuinely losing ground."
  },

  {
    slug: "pdd",
    name: "PDD Holdings",
    ticker: "NASDAQ: PDD",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "China Discount E-Commerce / Global Cross-Border (Temu)",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$87.42",
    score: "12 / 14",
    martinero: 87,
    file: "companies/pdd.html",
    personalNote: "PDD is the sharpest gap I've found yet between what the scorecard says and what the stock price says — 11 of 14 criteria met, a Martinero Index of 85, and the stock is still down almost 30% over the last year. The business itself is genuinely excellent: Pinduoduo has grown past JD.com domestically, the balance sheet carries more cash than half the market cap, and founder Colin Huang still holds nearly 32% of the company, the strongest founder alignment of any e-commerce name I've built. What's actually weighing on the stock is real, not sentiment-only — Temu lost its US tariff exemption, the EU just added its own duty on top, and Temu's user base has genuinely shrunk as the company retools its shipping model from direct-from-China to local warehousing. That's a real headwind to the growth story, not a made-up one. The ROIC miss is almost comically close — 14.92% against a 15% bar — which tells me this framework's binary cutoffs can occasionally punish a company for being a hair on the wrong side of an arbitrary line. Cheap for a real reason, or genuinely mispriced? I lean toward the latter, but I'd want to see Temu's MAU trend stabilize before calling this an obvious buy."
  },

  {
    slug: "se",
    name: "Sea Limited",
    ticker: "NYSE: SE",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "Southeast Asia E-Commerce, Digital Entertainment & Fintech",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$75.36",
    score: "9 / 14",
    martinero: 78,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 36.3, prior: 28.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 43.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Southeast Asia's e-commerce, gaming and fintech leader: Shopee is the clear #1, Garena is solid, and Monee (a $12.6B loan book) is growing fast. Q3 2026 revenue rose 43.4% to $8.58B and net income rose 34%, but GAAP operating margin eased to 7.74% and the shares fell from about $119 in late August to the mid-$70s. At about 10.6x trailing free cash flow against a 16.6x own average it now passes the entry-multiple test; thin GAAP margins and share dilution still hold the score back (9/14). Sea approved a further $1.0B buyback.",
    file: "companies/se.html",
    personalNote: "Sea Limited is the most literal turnaround story in this whole e-commerce batch. This isn't a company still promising future profitability — Shopee, Garena and Monee are all making money at the same time right now, after years of Sea deliberately burning cash to win share. The margin chart alone tells the story: a clean, uninterrupted five-year climb from -15.9% to +8.65%, no zigzagging. What keeps this at a 72 rather than higher is that the margin, while genuinely improving, is still thin by this framework's standards, and TikTok Shop is a real, fast-growing threat in Sea's home market rather than a hypothetical one. There's also a fun connection to the rest of this batch: Sea just launched a 'Turbo Delivery' service in Brazil aimed squarely at Amazon and MercadoLibre, both of which I've covered elsewhere on this site. I like this business more than the score alone suggests — a genuine, working turnaround with a founder who still controls the company through multi-class voting shares — but I'd want to see operating margin actually clear double digits before calling this cheap rather than fairly priced."
  },

  {
    slug: "cpng",
    name: "Coupang, Inc.",
    ticker: "NYSE: CPNG",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "South Korea E-Commerce & Fast Delivery Logistics",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$15.19",
    score: "7 / 14",
    martinero: 52,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 13.9, prior: 24.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 7.5 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Korea's clear #1 e-commerce platform (37.7% usage share vs Naver's 27.2%) with a real Rocket Delivery logistics moat, but the financials are weak. Q3 2026 revenue was $9.96B (+7.5%, +11% in constant currency) with a $450M GAAP operating loss, including $248M of fire losses; Q2 carried a $410M privacy fine. TTM free cash flow is now negative (-$409M), net cash is down to $387M and the shares are around $15. It still clears market share, net cash, share count, insider ownership, capex and margin stability; it misses margin, concentration, ROIC, FCF conversion and entry multiple (7/14).",
    file: "companies/cpng.html",
    personalNote: "Coupang is the batch's clearest lesson in separating market position from financial health right now — those are two very different questions here. The market position is genuinely excellent: Coupang built a real logistics moat with Rocket Delivery and it shows in the usage numbers, clearly ahead of Naver. But the financials are rough. A $410 million fine over a data breach that exposed 37 million customers' data drove the company's worst quarter since its 2021 listing — and that's disclosed and one-off, easy enough to look past. What actually gives me pause is that Q1 2026 was already posting a loss before the fine hit, and revenue growth has slowed to the weakest pace in Coupang's history as a public company. Founder Bom Kim controls about 76% of the vote through 29-to-1 super-voting shares despite owning only about 9% of the economics, which is worth knowing given the breach happened on his watch. I'd want to see at least two clean quarters, with the fine fully behind them, before treating the current cheap-looking price as an opportunity rather than a warning."
  },

  {
    slug: "jd",
    name: "JD.com, Inc.",
    ticker: "NASDAQ: JD",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "China E-Commerce, Logistics & Retail (1P Model)",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$27.91",
    score: "7 / 14",
    martinero: 52,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 12.9, prior: 6.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 3.5 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "China's largest retailer by revenue, running a first-party logistics model with thin margins but a very large net cash position (about $22.8B at the Q2 balance sheet, more than half the market cap). Q3 2026 revenue was ¥309.6B (+3.5% YoY, the first rise of 2026) with GAAP operating income of ¥5.15B (1.7% margin), the third straight profitable quarter after the Q2-Q4 2025 food-delivery losses, and the CECONOMY acquisition closed. It still misses revenue CAGR, EBIT CAGR, operating margin, FCF CAGR, market concentration, ROIC/WACC and entry multiple, while market share, net cash, FCF conversion, share count, insider ownership and capex all clear (7/14).",
    file: "companies/jd.html",
    personalNote: "JD is the batch's best example of a company hurting itself on purpose. Alibaba and PDD are both dealing with pressure that's largely external — tariffs, a subsidy war Alibaba got pulled into. JD actually started this one: it chose to go after Meituan's food-delivery business in February 2025, and three quarters of real operating losses followed. I don't think that makes it a bad decision necessarily — JD is reportedly aiming for 30% food-delivery share by 2026, and the last two quarters show a real return to profit — but it's a choice, not something that happened to them, and that changes how I read the weak scorecard. What keeps me interested despite the 44 is the balance sheet: $22.78B of net cash against a $38.63B market cap is about as clean a margin of safety as this framework finds anywhere, and buybacks have already cut share count by 13% since 2021. I'd also flag a real contradiction I can't resolve from here: one source puts JD clearly at #2 in China e-commerce by GMV, but PDD's own dashboard on this site claims Pinduoduo has already passed JD domestically. Both can't be fully right, and I'm not going to pretend I know which one is."
  },

  {
    slug: "meli",
    name: "MercadoLibre, Inc.",
    ticker: "NASDAQ: MELI",
    sector: "Consumer Discretionary",
    industry: "Internet Retail",
    subIndustry: "Latin America E-Commerce, Fintech & Logistics",
    tags: ["E-Commerce"],
    dateFeatured: "2026-08-30",
    price: "$1,491.49",
    score: "10 / 14",
    martinero: 78,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 38.9, prior: 37.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 45.1 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The clear, widening #1 in Latin American e-commerce and fintech across 18 countries, with revenue compounding at 42.18% (FY21-25) and FCF at 128.96%. Q3 2026 revenue rose 45.1% to a record $10.75B, but operating margin slid to 6.3% (operating income down 6.6% YoY) on free shipping, warehouses and affiliate spend, and net debt rose to 2.23x EBITDA as the credit book grew. The shares are down about 34% over 52 weeks, leaving trailing P/E near 40x against a 66.3x own average. Misses: operating margin, ROIC (13.03%), net debt/EBITDA and gross-margin stability (10/14).",
    file: "companies/meli.html",
    personalNote: "MercadoLibre is the easiest story to like in this whole batch, and I mean that as a genuine compliment, not a knock on the framework's rigor. There's no tariff fight, no self-inflicted price war, no supervoting founder drama — just a dominant platform in a region growing faster than the global e-commerce average, compounding both revenue and free cash flow at rates nothing else here comes close to. And unlike most 'great business' stories, this one currently trades at a P/E below its own recent average, while the stock is actually down over the past year despite the business just posting its fastest growth in nearly four years. That combination — accelerating fundamentals, compressing valuation — is rare enough that I wanted it to be the batch's closing pick. The two things keeping this from a perfect score are worth taking seriously, though: margin has been drifting down for several quarters straight as they lean into logistics and Mercado Crédito, and I'd want to see that stabilize before assuming it's purely growth investment and not competitive pressure. I'd also flag the debt structure for what it is — most of it funds their own lending book, not the core commerce business — but it's exactly the kind of thing worth re-checking each quarter as that credit portfolio keeps scaling."
  },

  {
    slug: "samsung",
    name: "Samsung Electronics Co., Ltd.",
    ticker: "KRX: 005930",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "Memory Semiconductors, Foundry & Consumer Electronics",
    tags: ["Memory Cycle", "TSMC Competitor"],
    dateFeatured: "2026-08-31",
    price: "₩196,800",
    score: "8 / 14",
    martinero: 63,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 11.0, prior: 16.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 126.9 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "TSMC's only real foundry rival, but really two businesses in one: a dominant #1 memory franchise (39% DRAM share, 29% NAND share) riding an AI-driven supercycle, with Q3 2026 revenue of ₩195.3T (+126.9% YoY) and a record ₩107.4T operating profit (55.0% margin), and a distant #2 in foundry at 6.5-7% vs TSMC's 72-73%. The 5-year revenue and EBIT CAGRs miss only because the window captures FY2023's trough; FCF conversion has now slipped to about 74% as capex steps up (₩29T in Q3). Stock sits about 47% below its 52-week high of ₩374,500 at ₩196,800, with P/E near 6x. Control runs through a Korean chaebol cross-shareholding pyramid (Lee family → Samsung C&T → Samsung Life → 8.51% of Samsung Electronics).",
    file: "companies/samsung.html",
    personalNote: "Samsung is the most timing-sensitive dashboard I've built so far, and I want to be upfront about that. Everything about this scorecard depends on which five years you look at: the trailing CAGRs are ugly because FY2023 was a genuine trough, but the last five quarters have been about as good as memory chip results get, with margin going from 6% to 52% in a year. That's not a typo, and it's also not something I'd assume just continues in a straight line — memory has burned people who did that before, including Samsung itself in 2022-23. What I find most interesting isn't the memory story though, it's the foundry story: this whole dashboard exists because someone might read 'Samsung' as 'the other TSMC,' and the numbers say that's not really true right now — the gap to TSMC in foundry share actually widened this year, not narrowed. So I'd hold two separate views on this one: memory Samsung looks like a genuine, currently-undervalued compounder given how little the multiple has moved despite the stock's own rally; foundry Samsung still looks like a distant second place with no clear sign of catching up. Worth watching both threads separately rather than treating this as a single story."
  },

  {
    slug: "intel",
    name: "Intel Corporation",
    ticker: "NASDAQ: INTC",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "CPUs, Data Center & Foundry",
    tags: ["Turnaround Bet", "TSMC Competitor"],
    dateFeatured: "2026-08-31",
    price: "$59.66",
    score: "3 / 14",
    martinero: 31,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: -0.4, prior: -2.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 21.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The most dramatic risk/reward story in this batch: Q3 2026 revenue grew 21% to $16.5B with GAAP operating margin at 15.3% (data-center revenue +78%), yet the scorecard is still one of the weakest on the site. Revenue is about 24% below its FY2021 peak, ROIC badly misses its cost of capital, FCF was negative four straight years, and a $23B equity raise pushed weighted shares up about 16% YoY, though it also moved the balance sheet to net cash. The stock is about 58% below its $142 high at $59.66 after a roughly +75% one-year gain, and the CFO sees PC weakness through H1 2027. Intel Foundry remains a distant, unproven challenger to TSMC.",
    file: "companies/intel.html",
    personalNote: "Intel is the one where I most want to flag the gap between the stock chart and the scorecard, because it's genuinely the widest gap on the whole site. Up 260% in a year, and simultaneously one of the worst-scoring dashboards I've built — both things are true at once, and I don't think either one cancels the other out. The bull case here isn't really a financial-statement case yet; it's a bet on a specific turnaround story with unusually credible backers: the U.S. government taking an equity stake to keep leading-edge chipmaking domestic, Nvidia putting in real money and a real partnership, Apple reportedly in talks about foundry capacity. That's a different kind of signal than a normal 'insider buying' data point, and I didn't want to just score it as a zero and move on — there's a governance note on the ownership page walking through why. But I also don't want to talk myself into ignoring what the numbers say: negative economic returns, heavy dilution, capex eating over a fifth of revenue, and a valuation multiple that's almost impossible to read meaningfully off a still-thin FCF base. Q2 2026's operating margin was the best in years, and if that holds up over a few more quarters I'd want to revisit this scorecard rather than treat it as fixed. For now, this is a stock I'd watch closely and a business I wouldn't yet call cheap or proven — those are different questions, and Intel is a good reminder to keep asking them separately."
  },

  {
    slug: "micron",
    name: "Micron Technology, Inc.",
    ticker: "NASDAQ: MU",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "Memory Semiconductors (DRAM, NAND & HBM)",
    tags: ["Memory Cycle", "AI Infrastructure"],
    dateFeatured: "2026-08-31",
    price: "$760.19",
    score: "7 / 14",
    martinero: 56,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 256.3, prior: 48.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q1 FY2027", growth: 366.3 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The US-based leg of the memory trio alongside Samsung and SK hynix. Q1 FY2027 revenue reached $63.6B (+366.3% YoY) at an 82.9% GAAP operating margin, with net cash of about $114B, though sequential growth is slowing and FCF conversion (about 62%) and 21% capex intensity remain the weakest of the three. At $760 the stock is about 39% below its $1,255 high and trades at roughly 9.4x trailing FCF versus a 45x own-history average; the 5-year CAGRs still miss because the FY21-25 window ends before the ramp.",
    file: "companies/micron.html",
    personalNote: "Micron is a useful check on how much a stock chart alone can mislead you. It's up more than SK hynix over the past year, and yet this is clearly the weaker of the two scorecards — 7/13 versus 10/13, Martinero 56 versus 89. None of that is because Micron's business is bad; if anything, the most recent quarter here is the single most explosive number in this whole memory batch, an 80% operating margin on revenue that's up 3.5x year-over-year. The gap comes down to a few specific, real things: Micron is burning more of its cash flow on capex than SK hynix is right now, its market position is a genuine #2 rather than a clear #1, and it doesn't have the kind of anchor shareholder structure that gave Samsung and SK hynix a pass on the insider-ownership criterion — Micron really is just a widely-held public company with no founder backstop. I don't think that makes Micron a worse investment necessarily, but I do think it makes it a more purely momentum-driven one right now, where more of the case rests on the trend continuing rather than on a moat that's already fully priced in. Between the two, if I had to hold only one through a memory-cycle downturn, SK hynix's scorecard gives me more comfort — but Micron is the one I'd watch most closely for a re-rating if that gap closes."
  },

  {
    slug: "rigetti",
    name: "Rigetti Computing, Inc.",
    ticker: "NASDAQ: RGTI",
    sector: "Technology",
    industry: "Quantum Computing",
    subIndustry: "Superconducting-Qubit Quantum Computing Hardware",
    tags: ["Speculative Growth", "Pre-Profit", "Quantum Computing"],
    dateFeatured: "2026-09-01",
    price: "$7.16",
    score: "2 / 14",
    martinero: 43,
    file: "companies/rigetti.html",
    personalNote: "Rigetti is the one company in this batch where the standard scorecard caught something I don't think I'd have seen otherwise: revenue actually went down over the FY2021-2025 window, even though the stock has had a wild multi-year run and just landed a $100M CHIPS Act letter of intent. That's a real, mechanical finding from plugging the same numbers into the same framework every other company here gets — exactly what a bespoke, gentler scorecard for early-stage names might have talked around. Q2 2026 looks like a genuine inflection (+185% YoY on actual system shipments), but one good quarter against a five-year decline is a start, not a trend. Of the four quantum names here, this is the one I'd want two or three more quarters of real growth from before taking the recent momentum at face value."
  },

  {
    slug: "d-wave",
    name: "D-Wave Quantum Inc.",
    ticker: "NYSE: QBTS",
    sector: "Technology",
    industry: "Quantum Computing",
    subIndustry: "Quantum Annealing Hardware & Cloud Services",
    tags: ["Speculative Growth", "Pre-Profit", "Quantum Computing"],
    dateFeatured: "2026-09-01",
    price: "$9.56",
    score: "4 / 14",
    martinero: 60,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 179.5, prior: 0.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 20.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The strongest of four quantum-computing names on the site's standard scorecard, helped by a distinct position as essentially the only commercial-scale public vendor of quantum annealing. FY2025 revenue grew 178.5% to $24.59M, and Q3 2026 revenue of $4.5M was up 20.7% YoY, but the operating loss was $53.5M. The balance sheet holds $841M in net cash, insider ownership is thin (~0.88%) and the share count has roughly tripled since the SPAC. Result: 4 of 14 criteria met, Martinero Index 60/100.",
    file: "companies/d-wave.html",
    personalNote: "D-Wave is the one name in this batch where I think the market-share criterion genuinely deserves a Met: quantum annealing is a real, distinct architecture from the gate-model approach IonQ, Rigetti, Google and IBM are all racing on, and D-Wave is close to the only commercial-scale public company selling it. That's a meaningfully different, more defensible position than 'one of many gate-model startups.' Q2 2026 revenue of $3.1M looks like a slowdown next to Q2 2025's $15.0M, but that prior quarter included a lumpy system sale, not a sustainable run-rate — the real story is still deepening losses and thin insider alignment (under 1%). A Martinero Index of 28 puts this second of the four, behind IonQ on scale but ahead of Rigetti and Quantum Computing Inc on a cleaner niche story."
  },

  {
    slug: "quantum-computing-inc",
    name: "Quantum Computing Inc.",
    ticker: "NASDAQ: QUBT",
    sector: "Technology",
    industry: "Quantum Computing",
    subIndustry: "Photonic Quantum Computing & Semiconductor Foundry Services",
    tags: ["Speculative Growth", "Pre-Profit", "Quantum Computing"],
    dateFeatured: "2026-09-01",
    price: "$6.33",
    score: "3 / 14",
    martinero: 55,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 75.0, prior: 0.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 2374.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The smallest and most acquisition-driven of four quantum-computing names on the site's scorecard. Three 2026 acquisitions took quarterly revenue from $61K (Q2 2025) to $9.5M in Q3 2026 (+2,374% YoY off a $384K base), though revenue is still small next to roughly $1.1B in net cash. Capex runs at about 10x annual revenue and the share count is up nearly 7x since FY2021, while founder Yuping Huang's ~10% stake is a real positive. Result: 3 of 14 criteria met, Martinero Index 55/100.",
    file: "companies/quantum-computing-inc.html",
    personalNote: "Quantum Computing Inc is the hardest of the four to get an honest read on, because the most important fact about its recent numbers isn't really about quantum computing at all: the jump from a $61K quarter to a $5.6M quarter is mostly M&A, not photonics demand, after three 2026 acquisitions including a semiconductor foundry that has nothing to do with the core photonics product line. I don't think that makes the revenue fake, but the growth rate is measuring roll-up activity more than organic traction. The one real positive: founder and Chief Scientist Yuping Huang's roughly 10% personal stake, a genuine alignment signal rare among these four names. But capex running at something like 10x annual revenue, on a business still generating single-digit millions in sales, is the number I keep coming back to. A Martinero Index of 23 feels right: real cash, a real founder stake, and a genuinely uncertain path from here."
  },

  {
    slug: "sk-hynix",
    name: "SK hynix Inc.",
    ticker: "KRX: 000660",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "Memory Semiconductors (DRAM, NAND & HBM)",
    tags: ["Memory Cycle", "AI Infrastructure"],
    dateFeatured: "2026-08-31",
    price: "₩1,648,000",
    score: "11 / 14",
    martinero: 84,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 46.7, prior: 101.8 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026 (prelim)", growth: 327.9 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The real supplier behind the AI buildout: the #1 maker of HBM (high-bandwidth memory) at 58-62% share, the component Nvidia's GPUs physically depend on. Q3 2026 revenue topped ₩100T for the first time (₩104.6T, +328% YoY, preliminary) at an 80% operating margin, and net cash grew to ₩98.7T, with a ₩14T Q3 dividend and ₩20T buyback announced. Valuation is the exception: the headline trailing P/E is inflated by a one-off gain and the normalized multiple runs well above its own history. Scorecard isn't flawless (FCF conversion, entry multiple and capex intensity miss), but 11 of 14 met is one of the strongest results on this site.",
    file: "companies/sk-hynix.html",
    personalNote: "Of the two names to come out of the TSMC-competitor detour, SK hynix is the one I'd actually want to own, and I think it's worth being explicit about why: Intel's case was 'the turnaround might work,' Samsung's was 'two different businesses pulling in different directions,' and SK hynix's is just... the numbers are good. Really good. Revenue nearly quadrupling in a year and margin going from 41% to 76% would normally make me suspicious of a one-off, but this maps directly onto something concrete and ongoing — every major AI accelerator needs HBM stacked next to the compute die, and SK hynix has held the lead in that specific product for a while now. What surprised me most building this one was the valuation math: at first glance the trailing P/E of 7.26x after a 536% year looks almost too good to be true — and it is. That figure is inflated by a one-off non-operating gain; strip it out and the normalized multiple is running around 27x, more than double the stock's own recent average. So the entry-multiple criterion does fail here, just not for the reason I expected going in — it's not that the market ignored the rally, it's that the cheap-looking headline number was hiding the real one. I'm not pretending this is risk-free — memory is savagely cyclical (FY2023 was a loss year for the whole industry, not just SK hynix), and Micron and Samsung are both racing to close the HBM gap. But of everything I've built recently, this is the dashboard where the fundamentals do the most work and the narrative does the least, and that's usually the combination I trust more."
  },

  {
    slug: "ionq",
    name: "IonQ, Inc.",
    ticker: "NYSE: IONQ",
    sector: "Technology",
    industry: "Quantum Computing",
    subIndustry: "Trapped-Ion Quantum Computing Hardware & Cloud Services",
    tags: ["Speculative Growth", "Pre-Profit", "Quantum Computing"],
    dateFeatured: "2026-09-01",
    price: "$20.72",
    score: "4 / 14",
    martinero: 57,
    momentum: { status: "accelerating", recent: 201.6, prior: 95.9 },
    quarterYoY: { period: "Q3 2026", growth: 336.0 },
    blurb: "The largest of four public quantum-computing pure-plays covered here (FY2025 revenue $130.02M), scored on the standard 14-criterion scorecard. Q3 2026 revenue was a record $173.8M (+336% YoY, partly from the SkyWater foundry acquired in August), remaining performance obligations reached $1.2B, and FY2026 revenue guidance was raised to $505-515M. Operating margin is still deeply negative, EBIT and FCF losses are widening and dilution is heavy, so it clears only 4 of 14 criteria (Martinero Index 57); the shares have fallen to about $20.7, down roughly 57% over 52 weeks.",
    file: "companies/ionq.html",
    personalNote: "IonQ is the one dashboard on this site I'd flag as genuinely high-risk, high-reward — a speculative bet, not a value pick. On the standard scorecard it only clears 4 of 14 criteria for a Martinero Index of 57: operating margin is -487%, both EBIT and FCF losses are widening, and shares outstanding have roughly doubled since 2021. But within that, IonQ is the strongest of the four public quantum-computing pure-plays I cover — by far the most revenue, the clearest realistic market position, and a $2.36B net-cash cushion that buys real runway. Quantum computing itself is still an early, unproven, deeply R&D-heavy industry — every public player here is loss-making, and nobody has yet demonstrated a commercial quantum advantage at meaningful scale — but the long-run promise (cryptography, drug discovery, materials science, optimization problems classical computers can't touch) is why serious capital keeps funding it despite the losses. I'd call this the most investable of the four on fundamentals, but 'most investable among speculative bets' and 'objectively strong' are different claims — this is a venture-stage wager on a technology that may take a decade or more to prove out, not a value pick."
  },

  {
    slug: "hapag-lloyd",
    name: "Hapag-Lloyd AG",
    ticker: "FRA (Xetra): HLAG / OTC: HPGLY",
    sector: "Container Shipping / Global Freight",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["Cyclical", "Family-Controlled", "Pending M&A"],
    dateFeatured: "2026-09-02",
    price: "€129.60",
    score: "4 / 14",
    martinero: 41,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -2.51, prior: 6.59 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 27.8 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Hapag-Lloyd is the world's #5 container carrier (~7.1% capacity share) and Maersk's Gemini Cooperation partner, even as the two remain rivals. Its financials trace the full freight-cycle round trip: a 2022 peak, a crash through FY2025 and a weak H1 2026. A rate-driven Q3 2026 rebound followed (revenue about €5.97B, +28% YoY; EBIT €935M) and full-year EBIT guidance was raised again, to about €1.7-2.1B. Control rests with the CSAV, Kühne and City of Hamburg anchor pact, and the pending $4.2B ZIM acquisition is not in guidance.",
    file: "companies/hapag-lloyd.html"
  },

  {
    slug: "zim",
    name: "ZIM Integrated Shipping Services Ltd.",
    ticker: "NYSE: ZIM",
    sector: "Container Shipping / Global Freight",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["Pending Acquisition", "Highly Cyclical"],
    dateFeatured: "2026-09-02",
    price: "$29.32",
    score: "3 / 14",
    martinero: 37,
    momentum: { status: "decelerating", recent: -18.07, prior: 63.25 },
    quarterYoY: { period: "Q3 2026", growth: 52.62 },
    blurb: "ZIM is a global container carrier, roughly #10 by TEU capacity (~2.4% share) and a much smaller rival to Maersk. Its results are sharply cyclical: after two quarters of operating losses, Q3 2026 revenue rose 53% YoY to $2.71B and net income reached $830M on a $2,480/TEU average freight rate. Full-year guidance was raised again and a $2.01/share dividend was declared, but it still clears only 3 of 14 scorecard criteria (Martinero Index 37/100). The pending $35.00/share cash acquisition by Hapag-Lloyd now awaits a new Israeli Golden Share application, with closing targeted for Q1 2027, and the stock trades near $29, about 16% below the offer.",
    file: "companies/zim.html"
  },

  {
    slug: "cosco-shipping",
    name: "COSCO SHIPPING Holdings Co., Ltd.",
    ticker: "HKEX: 1919 / SSE: 601919",
    sector: "Container Shipping / Global Freight (Chinese State-Owned Enterprise)",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["State-Owned", "Deep Cyclical", "Dual-Listed A/H"],
    dateFeatured: "2026-09-02",
    price: "HK$16.81",
    score: "4 / 14",
    martinero: 40,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -6.1, prior: 33.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 29.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "COSCO SHIPPING Holdings is the world's fourth-largest container line (~10.7% capacity share) and a Chinese state-owned enterprise, dual-listed in Hong Kong and Shanghai. Earnings swing with the freight-rate cycle: from the 2021-22 supercycle through a 2023 crash to a partial recovery. Q3 2026 revenue rose 29% YoY to about ¥75.7B and attributable profit rose 81% to ¥17.2B on higher rates and Middle East-driven longer voyages. Five-year growth, margin and valuation metrics are still well below this framework's bars, while the balance sheet (net cash, ~6.5% share-count reduction, a higher dividend yield) remains a genuine strength.",
    file: "companies/cosco-shipping.html"
  },

  {
    slug: "evergreen-marine",
    name: "Evergreen Marine Corp (Taiwan) Ltd.",
    ticker: "TWSE: 2603",
    sector: "Container Shipping / Global Freight",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["Cyclical", "Dividend Payer"],
    dateFeatured: "2026-09-02",
    price: "NT$257.50",
    score: "4 / 14",
    martinero: 33,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -18.23, prior: 67.53 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 51.44 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Evergreen Marine is Taiwan's flagship container carrier and the anchor of the Ocean Alliance, ranking #7 globally by fleet capacity (~5.5% share). Q3 2026 revenue jumped 51.4% YoY to NT$146.8B and net income more than doubled to NT$46.6B (EPS NT$21.53), taking nine-month EPS past full-year 2025 as peak-season demand and port congestion tightened effective capacity. The Chang family and Evergreen Group entities hold roughly 21%, net leverage is still small, and the trailing P/E (~7x) sits about 16% above its post-supercycle average. TWSE-listed only, with no actively-traded U.S. ADR.",
    file: "companies/evergreen-marine.html"
  },

  {
    slug: "hmm",
    name: "HMM Co., Ltd.",
    ticker: "KRX: 011200",
    sector: "Container Shipping / Global Freight",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["State-Owned", "Turnaround Bet"],
    dateFeatured: "2026-09-02",
    price: "₩20,800",
    score: "2 / 14",
    martinero: 31,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -6.9, prior: 39.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 52.5 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "HMM is South Korea's largest ocean carrier and a direct global competitor to Maersk, but ranks only #9 worldwide by container capacity (~2.9% share) at roughly a fifth of Maersk's fleet size. Every growth metric in this scorecard is negative largely because the fixed FY2021-25 window starts at the pandemic freight-rate supercycle's peak, though Q3 2026 revenue jumped 52% YoY to ₩4.13T with a ~34% operating margin and a new policy of paying out at least 30% of net profit as dividends. Heavy historical dilution (+92.9% share count), a valuation above its own boom-adjusted history on FY data, and thin FY margins keep the scorecard weak. HMM remains majority-owned by two state creditors, KDB and KOBC (~65% combined), who have been trying and failing to exit since 2023.",
    file: "companies/hmm.html"
  },

  {
    slug: "yang-ming",
    name: "Yang Ming Marine Transport Corporation",
    ticker: "TWSE: 2609",
    sector: "Container Shipping / Global Freight",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["Cyclical", "State-Linked"],
    dateFeatured: "2026-09-02",
    price: "NT$59.50",
    score: "3 / 14",
    martinero: 36,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -26.56, prior: 58.37 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 52.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Taiwan's #2 container carrier and the world's #7 by TEU capacity (~2.1-2.3% share), a Premier Alliance partner alongside ONE and HMM. Revenue and profit round-tripped from a 2021-22 pandemic freight-rate windfall (60%+ operating margins) to a 2023 near-breakeven trough and a still-thin 8.99% FY2025 margin, but Q3 2026 revenue rebounded 52% YoY to NT$64.15B with EPS of NT$5.32, the highest in eleven quarters. A strong net-cash balance sheet (NT$110.8B) and ~14% Taiwan-government-linked ownership are the clear positives; ROIC below WACC, negative FCF, and rising fleet-renewal capex keep the scorecard weak at 3/14.",
    file: "companies/yang-ming.html"
  },

  {
    slug: "maersk",
    name: "A.P. Møller - Mærsk A/S",
    ticker: "CPH: MAERSK-B / OTC: AMKBY",
    sector: "Container Shipping / Terminals & Logistics",
    industry: "Industrials",
    subIndustry: "Container Shipping",
    tags: ["Founder-Controlled", "Cyclical"],
    dateFeatured: "2026-09-02",
    price: "DKK 20,980",
    score: "5 / 14",
    martinero: 44,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -2.7, prior: 8.7 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 27.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "World's #2 container shipping line by capacity (~13% of global fleet, behind MSC's ~21.6%), controlled since 1904 by the A.P. Møller Foundation, which holds roughly 41.5% of share capital and 51.45% of voting rights. Revenue, EBIT and free cash flow all show negative 5-year CAGRs because the window brackets the 2021-22 supercycle and the 2023 crash, despite a sharp 2026 recovery: Q3 2026 revenue rose 27% YoY to $18.1bn, EBIT hit $3.3bn, and full-year underlying EBIT guidance was raised again to $8.0-8.5bn, though the quarter missed analyst estimates and shares fell. The balance sheet stayed net-cash every year of the period and the share count has shrunk by over a fifth on buybacks, but the trailing P/E on FY/Q2 data (20.75x) is well above the stock's own 5-year average.",
    file: "companies/maersk.html",
    personalNote: "Fun personal footnote: I started my career at Maersk back in 2007. Left in 2009, though, so that's a nostalgia point, not an insider edge — I have no real read on how the place runs today, and the dashboard below is built the same way as every other one on this site. The tricky part of this sector, and the reason the scorecard looks rough, is the lag: freight rates move fast, but new ship capacity takes years to order and deliver, so supply always arrives late — either piling onto a boom until it becomes a glut, or missing a trough entirely. That's why revenue, EBIT and FCF all show negative 5-year CAGRs here: the window happens to start at the 2021-22 supercycle peak and end after the 2023 crash, which is a cycle-timing artifact, not a deteriorating business. The valuation is what actually gives me pause — at 20.75x trailing P/E against a 5.80x five-year average, the stock is pricing in a better cycle than the fundamentals have delivered yet. What holds up regardless of timing: the Møller family has controlled this company since 1904 and still holds roughly 41.5% of the capital and over half the voting rights, the balance sheet stayed net-cash through the crash, and the share count has shrunk by more than a fifth on buybacks. Five of 13 criteria met is a mediocre score, and I think that's the honest read of a cyclical, lagging-supply business priced for a recovery it hasn't fully delivered yet."
  },

  {
    slug: "oracle",
    name: "Oracle",
    ticker: "NYSE: ORCL",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Enterprise Software",
    tags: [],
    dateFeatured: "2026-09-03",
    price: "$115.26",
    score: "4 / 14",
    martinero: 46,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 17.35, prior: 8.38 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q2 FY27", growth: 37.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Long-standing #1 in relational databases now making a massive bet on AI cloud infrastructure (OCI). Q2 FY2027 revenue rose 38% and OCI grew 146% to $10.0B, but free cash flow was -$24.4B in the quarter, net debt/EBITDA is 3.86x and new share issues are diluting holders. The stock is down about 49% from its FY2026 fiscal year-end close and trades well below its own average P/E.",
    file: "companies/oracle.html"
  },

  {
    slug: "tencent",
    name: "Tencent Holdings Limited",
    ticker: "OTC: TCEHY (ADR) / HKEX: 0700.HK",
    sector: "Social Media, Gaming & Fintech",
    industry: "Technology",
    subIndustry: "China Internet Platform (Social, Gaming, Fintech, Cloud)",
    tags: ["Duopoly"],
    dateFeatured: "2026-09-04",
    price: "$42.50",
    score: "10 / 14",
    martinero: 74,
    momentum: { status: "accelerating", recent: 13.86, prior: 8.41 },
    quarterYoY: { period: "Q3 2026", growth: 8.0 },
    blurb: "Tencent is China's dominant social/gaming/fintech platform: WeChat's ~1.45bn MAU underpins the world's largest video-game publisher by revenue and a close #2 in Chinese mobile payments. Q3 2026 revenue rose 8% to RMB207.3B (a miss), but capex jumped to RMB81.4B (accrual basis), free cash flow was -RMB69.1B and the balance sheet swung to RMB13.7B net debt. Margins are well above the FY2022 trough, though trailing FCF conversion and capex intensity now fail the framework's bars. At a ~10.9x trailing P/E (estimate), the stock trades at a deep discount to its own history.",
    file: "companies/tencent.html"
  },

  {
    slug: "adobe",
    name: "Adobe Inc.",
    ticker: "NASDAQ: ADBE",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Creative, Document & Digital Experience Software",
    tags: ["AI/SaaS"],
    dateFeatured: "2026-09-04",
    price: "$205.01",
    score: "9 / 14",
    martinero: 77,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 12.09, prior: 10.53 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q4 FY2026", growth: 10.8 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Adobe is the long-standing #1 in professional creative software and still leads document software (Acrobat/PDF). FY2026 was a record year, with revenue up 12% to $26.6B, a 35.4% operating margin and free cash flow above EBIT, while buybacks cut diluted shares 15% since FY2022. But growth still misses the 15% bar, FY2027 guidance implies only about 5% revenue growth and 3% ARR growth, insiders own just 0.14%, and the stock is down about 67% from its FY2023 close on generative-AI fears.",
    file: "companies/adobe.html"
  },

  {
    slug: "spacex",
    name: "Space Exploration Technologies Corp.",
    ticker: "NASDAQ: SPCX",
    sector: "Space Launch, Satellite Broadband & AI Infrastructure",
    industry: "Industrials",
    subIndustry: "Space Launch & Satellite Communications",
    tags: ["IPO Exception", "Near-Monopoly", "Founder-Controlled"],
    dateFeatured: "2026-09-05",
    price: "$139.11",
    score: "4 / 14",
    martinero: 59,                    // Martinero Index (weighted 1-100 score, see About) — N/A criteria treated as neutral (effective score 3)
    quarterYoY: { period: "Q3 2026", growth: 161.4 },
    blurb: "SpaceX IPO'd on June 12, 2026 (NASDAQ: SPCX, $135 per share). Q3 2026 revenue rose 161% to $14.6B on a surge in its AI segment and Starlink, with operating income of $2.8B. Capex of $19.6B in the quarter and a loss-making FY2025 base, plus only months of trading history, keep 7 of 14 criteria N/A.",
    file: "companies/spacex.html"
  },

  {
    slug: "amd",
    name: "Advanced Micro Devices, Inc.",
    ticker: "NASDAQ: AMD",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "CPUs, GPUs & AI Accelerators",
    tags: ["Intel Competitor", "AI Compute"],
    dateFeatured: "2026-09-05",
    price: "$488.78",
    score: "9 / 14",
    martinero: 70,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 34.34, prior: 13.69 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 44.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A strong, fast-improving #2 in x86 CPUs (34.1% share vs. Intel) and a distant but credible #2 in AI accelerators (vs. Nvidia's 73-80%+ share). Q3 2026 revenue rose 44.7% to $13.4B with Data Center +97% and a Q4 guide of about $17B. Revenue and free cash flow are both compounding at over 20% annually and the balance sheet carries net cash every year, but operating margin and ROIC still haven't recovered from the goodwill-heavy Xilinx/Pensando deals, and insider ownership is thin.",
    file: "companies/amd.html"
  },

  {
    slug: "berkshire-hathaway",
    name: "Berkshire Hathaway Inc.",
    ticker: "NYSE: BRK.B",
    sector: "Financials",
    industry: "Diversified Holding Company",
    subIndustry: "Insurance, Rail, Energy & Public Equities Conglomerate",
    tags: [],
    dateFeatured: "2026-09-05",
    price: "$592.94",
    score: "5 / 14",
    martinero: 57,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "flat", recent: 0.0, prior: 1.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 10.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A diversified conglomerate of insurance, rail (BNSF), energy (BHE) and manufacturing plus a large public-equity portfolio, holding about $357B in cash and T-bills. Q3 2026 revenue rose about 11% but operating earnings fell about 6% on weaker insurance, while Greg Abel stepped up buybacks to $9.6B in the quarter. It is a fortress-balance-sheet story, not a growth story, and the shares are richer against their own history after the rally.",
    file: "companies/berkshire-hathaway.html"
  },

  {
    slug: "eli-lilly",
    name: "Eli Lilly and Company",
    ticker: "NYSE: LLY",
    sector: "Healthcare",
    industry: "Pharmaceuticals",
    subIndustry: "GLP-1 / Incretin Therapies & Diversified Pharma",
    tags: [],
    dateFeatured: "2026-09-05",
    price: "$1,149.36",
    score: "11 / 14",
    martinero: 85,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 44.7, prior: 32.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 38.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The maker of Mounjaro and Zepbound — the tirzepatide franchise that took the #1 spot in the GLP-1 duopoly from Novo Nordisk, with revenue and EBIT compounding at 23%+ and 37%+ over five years and margins expanding every year. Clears growth, margin, ROIC, balance-sheet, market-position and valuation-vs-history bars; misses cluster in the capex/cash-conversion story as manufacturing capacity is built out — FCF growth, FCF conversion and capex intensity all fall short.",
    file: "companies/eli-lilly.html"
  },

  {
    slug: "jpmorgan-chase",
    name: "JPMorgan Chase & Co.",
    ticker: "NYSE: JPM",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: [],
    dateFeatured: "2026-09-05",
    price: "$346.19",
    score: "8 / 14",
    martinero: 74,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 4.5, prior: 12.3 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 8.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The largest U.S. bank by assets, earning a ~20% return on tangible equity with a 14.5% CET1 buffer and a steady capital-return record. Q3 2026 managed revenue grew 8% to $50.9bn and net income rose 6% to $15.3bn, though expenses grew 12% and the shares now trade above their own five-year valuation range. Strong on profitability and capital strength; misses sit in growth bars, market concentration and valuation.",
    file: "companies/jpmorgan-chase.html"
  },

  {
    slug: "procter-gamble",
    name: "Procter & Gamble Co.",
    ticker: "NYSE: PG",
    sector: "Consumer Staples",
    industry: "Household & Personal Products",
    subIndustry: "Household Products",
    tags: ["FMCG", "Dividend Aristocrat"],
    dateFeatured: "2026-09-07",
    price: "$165.40",
    score: "7 / 14",
    martinero: 68,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 3.26, prior: 1.51 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q1 FY2027", growth: 4.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A mature, extremely well-run consumer-staples giant: industry-leading margins, ~21% ROIC, conservative leverage and a 70-year dividend-growth streak, but only low-single-digit growth. Q1 FY2027 net sales rose 4% (organic +4%) to $23.3B, and the shares rallied to ~$165 on the report, putting the P/E slightly above its own five-year average. Meets 7 of 14 criteria; growth, FCF conversion, fragmented markets, insider ownership and entry multiple are the misses.",
    file: "companies/procter-gamble.html"
  },

  {
    slug: "colgate-palmolive",
    name: "Colgate-Palmolive Company",
    ticker: "NYSE: CL",
    sector: "Consumer Staples",
    industry: "Household & Personal Products",
    subIndustry: "Oral Care, Personal/Home Care & Pet Nutrition",
    tags: ["FMCG", "Dividend King"],
    dateFeatured: "2026-09-07",
    price: "$97.94",
    score: "9 / 14",
    martinero: 64,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 1.4, prior: 3.31 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 4.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Long-standing #1 in global toothpaste (41.3% value share, still gaining) with a stable ~20% operating margin, low leverage and 63 straight years of dividend growth — plus a genuine second growth leg in Hill's Pet Nutrition (~23% of sales, up nearly 60% in five years). Growth is mature and low-single-digit against this framework's 15% bars, insider ownership is essentially zero (0.13%), and the stock trades roughly 14% above its own 5-year average P/E.",
    file: "companies/colgate-palmolive.html"
  },

  {
    slug: "reckitt-benckiser",
    name: "Reckitt Benckiser Group plc",
    ticker: "LSE: RKT",
    sector: "Consumer Staples",
    industry: "Household & Personal Products",
    subIndustry: "Household Hygiene, Health & Consumer Nutrition (FMCG)",
    tags: ["FMCG"],
    dateFeatured: "2026-09-07",
    price: "5,702.00p",
    score: "8 / 14",
    martinero: 67,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 1.79, prior: 1.5 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 3.3 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "A profitable, cash-generative FMCG operator (24.11% operating margin, 19.7% ROIC, 1.75x net debt/EBITDA, cheap-looking trailing P/E) held back by low-single-digit growth, weak FCF conversion (51.4%) and essentially zero insider ownership. The Q3 2026 update showed Core like-for-like growth of 3.3% (Emerging Markets +8.0%, North America -1.3% on Lysol supply constraints), but full-year growth guidance was trimmed to 3.5-4.5%. The Mead Johnson/Enfamil NEC baby-formula litigation overhang remains unresolved.",
    file: "companies/reckitt-benckiser.html"
  },

  {
    slug: "kimberly-clark",
    name: "Kimberly-Clark Corporation",
    ticker: "NASDAQ: KMB",
    sector: "Consumer Staples",
    industry: "Household & Personal Products",
    subIndustry: "Personal Care, Tissue & Consumer Paper Products",
    tags: ["FMCG"],
    dateFeatured: "2026-09-07",
    price: "$111.93",
    score: "6 / 14",
    martinero: 52,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -2.1, prior: -2.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: -0.4 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Huggies is a durable global #2 in diapers, ROIC clears both the 15% bar and WACC, and standalone net debt/EBITDA sat under 2x before the deal. But reported revenue, EBIT and FCF show negative 5-year CAGRs (distorted by the Suzano tissue JV), margins have not cleared 20%, FCF conversion is below 80%, insider ownership is negligible and capex is heavy. Q3 2026 net sales fell 0.4% with organic -1.3% (China disruption), and the $48.7B Kenvue acquisition closed on Nov 2, so the figures shown remain standalone.",
    file: "companies/kimberly-clark.html"
  },

  {
    slug: "pepsico",
    name: "PepsiCo",
    ticker: "NASDAQ: PEP",
    sector: "Consumer Staples",
    industry: "Food & Beverage",
    subIndustry: "Packaged Foods & Soft Drinks",
    tags: ["Duopoly"],
    dateFeatured: "2026-09-07",
    price: "$145.44",
    score: "7 / 14",
    martinero: 56,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 2.25, prior: 0.42 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 5.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Frito-Lay's dominant snacks franchise and a genuine Coke/Pepsi beverage duopoly (plus Gatorade's #1 in sports drinks) are real, but mature single-digit growth, weak ~50% FCF conversion, and no founder/insider ownership are why Elliott Management built a $4B activist stake in Sep 2025 amid GLP-1-driven demand softness.",
    file: "companies/pepsico.html"
  },

  {
    slug: "mastercard",
    name: "Mastercard Incorporated",
    ticker: "NYSE: MA",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Payment Processing / Card Networks",
    tags: ["Duopoly"],
    dateFeatured: "2026-09-08",
    price: "$647.44",
    score: "12 / 14",
    martinero: 83,
    momentum: { status: "steady", recent: 14.79, prior: 13.0 },
    quarterYoY: { period: "Q3 2026", growth: 14.0 },
    blurb: "Visa's direct duopoly rival and a genuine toll-booth business in its own right: a strong #2 globally by card volume, not the #1, but with cleaner growth (EBIT and FCF both still clear 15%/year). Q3 2026 revenue grew 14% to $9.8B, with value-added services up 19%, and the shares still trade at a modest discount to their own FY21-25 average P/E.",
    file: "companies/mastercard.html"
  },

  {
    slug: "tesla",
    name: "Tesla, Inc.",
    ticker: "NASDAQ: TSLA",
    sector: "Electric Vehicles, Energy Storage & Robotics",
    industry: "Consumer Discretionary",
    subIndustry: "Electric Vehicles & Energy Storage",
    tags: ["Magnificent Seven"],
    dateFeatured: "2026-09-05",
    price: "$390.22",
    score: "6 / 14",
    martinero: 47,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -3.0, prior: 0.9 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: -0.2 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Revenue has compounded at over 15% a year for four years and Tesla still commands roughly half the US EV market, but Q3 2026 revenue was flat year over year (-0.2%) and GAAP operating margin was just 2.6% as AI/robotaxi/Optimus spend surged. Operating margin has fallen every year since FY2022, ROIC sits below the cost of capital and the stock trades near double its 5-year average P/E. Clears growth, market share, net debt/EBITDA, FCF conversion, founder ownership and capex intensity; misses the other eight criteria.",
    file: "companies/tesla.html",
    personalNote: "Tesla is the one on this list where I have to separate the story I want to believe from what the numbers actually say right now. Revenue growth is real, and the US EV dominance is real — roughly half the market, more some months. But margins have fallen every year since 2022, ROIC is now below Tesla's own cost of capital, and the stock is priced at close to double its own five-year average multiple. That combination — declining profitability plus a rich valuation — is exactly the setup I try to be careful about. Q2 2026's operating margin dropping to 1.4% while AI/robotaxi/Optimus spending ramps is the clearest sign yet that this is a real bet on a future business, not a business that's already there. I'm not writing Tesla off — Musk still owns a large, aligned stake, and the balance sheet is clean — but I'd want to see margins stabilize before this becomes more than a watch."
  },

  {
    slug: "unilever",
    name: "Unilever PLC",
    ticker: "LSE: ULVR / NYSE ADR: UL",
    sector: "Packaged Consumer Goods (Beauty, Personal Care, Home Care & Nutrition)",
    industry: "Consumer Staples",
    subIndustry: "Household & Personal Products",
    tags: ["FMCG"],
    dateFeatured: "2026-09-07",
    price: "£49.23",
    score: "6 / 14",
    martinero: 54,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -3.77, prior: 1.55 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 6.7 },  // latest reported period revenue YoY (non-scored, separate from annual trend)
    blurb: "The Dove/Persil/OMO consumer-goods giant has strong, stable ROIC (15.9%-17.8%) and steadily improving margins (20.05% operating margin in FY2025), but reported revenue, EBIT and free cash flow are flat to negative over five years. Q3 2026 turnover rose 6.7% reported (5.2% underlying, 2.9% volume), and the 2026 volume and margin outlook was upgraded. Clears operating margin, market share, ROIC/WACC, share count trend, capex intensity and margin stability; misses revenue/EBIT/FCF growth, market concentration, net debt/EBITDA, FCF conversion, entry multiple and insider/founder ownership.",
    file: "companies/unilever.html",
    personalNote: "Unilever was one of my first 'safe' blue-chip buys — the kind of stock you own because it's boring, not despite it. And for a long stretch it really was: revenue and earnings barely moved for years, the share price spent most of a decade going sideways, and the whole thesis came down to a dependable, ever-so-slightly-growing dividend rather than any real growth story. That's exactly what the numbers here confirm — five-year revenue and EBIT CAGRs that are basically flat to negative, even as the dividend kept showing up like clockwork. The ROIC is genuinely good and the balance sheet is fine, so this was never a bad business, just a slow one. Eventually the lack of any growth narrative wore me down and I sold to put the money somewhere with more of a story — the 2024-2025 margin turnaround and ice cream demerger came after I'd already moved on, which feels about right for how these things usually go."
  },

  {
    slug: "cerebras",
    name: "Cerebras Systems, Inc.",
    ticker: "NASDAQ: CBRS",
    sector: "Technology",
    industry: "Semiconductors",
    subIndustry: "AI Accelerators / Wafer-Scale Compute",
    tags: ["IPO Exception", "AI", "Fabless"],
    dateFeatured: "2026-09-08",
    price: "$108.72",
    score: "3 / 14",
    martinero: 54,                    // Martinero Index (weighted 1-100 score, see About) — N/A criteria treated as neutral (effective score 3)
    quarterYoY: { period: "Q3 2026", growth: 55.0 },
    blurb: "Wafer-scale AI-chip challenger to Nvidia that IPO'd in May 2026 at $185/share. Q3 2026 revenue was $210.8M GAAP (+55% YoY) and $230.9M on the company's core basis (+70%). Cloud services are now 67% of revenue, and full-year 2026 guidance was raised to $940-960M. The stock closed at $108.72 on Nov 13, about 41% below the IPO price. Real revenue growth and a roughly $8.6B post-IPO cash pile sit against a GAAP operating loss, extreme customer concentration and under 6 months of trading history, so 7 of 14 criteria are N/A and the 54/100 Martinero Index is provisional.",
    file: "companies/cerebras.html"
  },

  {
    slug: "netflix",
    name: "Netflix, Inc.",
    ticker: "NASDAQ: NFLX",
    sector: "Subscription Streaming Entertainment",
    industry: "Communication Services",
    subIndustry: "Streaming Video & Entertainment",
    tags: ["Streaming"],
    dateFeatured: "2026-09-09",
    price: "$62.15",
    score: "10 / 14",
    martinero: 85,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 15.85, prior: 15.65 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 11.8 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The largest streaming service globally by revenue and subscribers. Q3 2026 revenue was $12.87B (+11.8% YoY), with a 34.6% operating margin, ahead of guidance on expense timing. Operating margin has expanded from 17.82% (FY2022) to 29.49% (FY2025) and free cash flow reached $9.46B in FY2025, with net debt/EBITDA around 0.58x. The stock closed at $62.15 on Nov 13, about 54% below its June 2025 high, putting trailing P/E near 18x, far under its roughly 40x five-year average, with the ad-revenue forecast cut a watch item.",
    file: "companies/netflix.html",
    personalNote: "Netflix is an interesting one for me because a few years back I took a CPA course specifically on how to analyze a public company's balance sheet to find inconsistencies — the kind of forensic-accounting lens that can build toward a short-selling case. The instructor used Netflix as an example at one point. He stopped well short of actually recommending a short, but he flagged that there could be some inflated items, or at least real inconsistencies, in both the financial and non-financial KPIs — not fraud, just areas where the numbers deserved more scrutiny than most investors gave them. Looking at it now, years later, the honest update is: Netflix just kept rising. Whatever those flagged inconsistencies were, they clearly weren't disqualifying, and margins, free cash flow and leverage have all genuinely improved since then — a useful reminder that accounting skepticism and share-price performance don't always move together. I can still see what he might have meant, though: the content amortization has always been judgment-heavy, and Netflix quietly stopped reporting subscriber counts in 2025 — right when that used to be the single most-watched non-financial KPI for the company — which is exactly the kind of disclosure change that would catch a forensic accountant's eye, even years after the fact."
  },

  {
    slug: "sonova",
    name: "Sonova Holding AG",
    ticker: "SIX: SOON",
    sector: "Hearing Healthcare / MedTech",
    industry: "MedTech",
    subIndustry: "Hearing Aids",
    tags: [],
    dateFeatured: "2026-09-10",
    price: "CHF 284.00",
    score: "10 / 14",
    martinero: 69,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: -0.2, prior: -0.4 },  // revenue growth, most recent FY vs prior FY (non-scored, reported CHF; local-currency growth was +5.9% recent vs. high-single-digit prior)
    quarterYoY: { period: "H1 FY2026/27 (Sep 2026) (LC)", growth: 7.5 },  // latest reported period revenue YoY, local currency (non-scored) — reported CHF growth was -0.2% on FX headwinds
    blurb: "Global #1 hearing-aid maker (Phonak, Advanced Bionics) in a five-player oligopoly. H1 FY2026/27 sales were CHF 1,834.1m (+7.5% in local currencies, +6.7% in CHF), with the 11th straight quarter of Wholesale share gains. Core EBIT rose 22.9% to a 20.9% margin and full-year guidance was raised to 6-8% sales and 10-13% core EBIT growth. The share-price rebound has largely closed the valuation discount to its own history, and balance-sheet quality (1.1x net debt/EBITDA, 19% ROCE) remains well ahead of Demant.",
    file: "companies/sonova.html"
  },

  {
    slug: "amplifon",
    name: "Amplifon S.p.A.",
    ticker: "Borsa Italiana: AMP",
    sector: "Healthcare",
    industry: "Hearing Healthcare",
    subIndustry: "Hearing Aid Retail & Distribution",
    tags: [],
    dateFeatured: "2026-09-10",
    price: "€12.84",
    score: "6 / 14",
    martinero: 49,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: -0.56, prior: 6.6 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 2.1 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "World's largest hearing-aid retail/distribution network (not a manufacturer) is about to become one too — a pending, not-yet-closed ~€2.3-2.5bn acquisition of GN Store Nord's hearing-aid manufacturing business would end that distinction, but standalone growth has stalled and ROIC doesn't clear even a conservative WACC.",
    file: "companies/amplifon.html"
  },

  {
    slug: "cochlear",
    name: "Cochlear Limited",
    ticker: "ASX: COH",
    sector: "Hearing Healthcare / MedTech",
    industry: "MedTech",
    subIndustry: "Cochlear Implants (Implantable Hearing Solutions)",
    tags: ["Near-Monopoly"],
    dateFeatured: "2026-09-10",
    price: "A$139.65",
    score: "6 / 14",
    martinero: 53,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 0.19, prior: 4.81 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "H2 FY26", growth: 6.0 },  // latest reported half-year revenue YoY (non-scored, separate from annual trend)
    blurb: "The Australian dominant global leader in cochlear implants (~50-60% share) — surgically implanted devices for severe-to-profound hearing loss, a genuinely different category from conventional hearing aids (Demant/Oticon, Sonova/Phonak). Competes mainly with Austria's MED-EL (~25%) and Sonova-owned Advanced Bionics (~20%) in a tight, concentrated implant market. FY2026 was a rough operating year — revenue growth stalled, operating margin fell below 20% for the first time in five years, and statutory profit fell 62% on one-off write-downs — while the balance sheet stayed net-cash and capex stayed low.",
    file: "companies/cochlear.html"
  },

  {
    slug: "walmart",
    name: "Walmart Inc.",
    ticker: "NYSE: WMT",
    sector: "Consumer Defensive",
    industry: "Discount Stores & General Merchandise Retail",
    subIndustry: "Grocery, E-Commerce & Retail Media",
    tags: ["Founder-Controlled", "Defensive"],
    dateFeatured: "2026-09-10",
    price: "$127.95",
    score: "6 / 14",
    martinero: 56,
    momentum: { status: "steady", recent: 5.6, prior: 6.0 },
    quarterYoY: { period: "Q3 FY2027", growth: 5.2 },
    blurb: "The world's largest retailer by revenue ($713B FY2026; $745B trailing twelve months) with a fortress balance sheet (net debt/EBITDA about 1.3-1.4x), an unrivaled #1 position in US grocery and total retail, five straight years of declining share count, and a Walton family stake of about 44%. Q3 FY2027 revenue grew 5.2% to $188.8B with global e-commerce +17% and global advertising +25%, and guidance was raised again. Growth, margin and FCF-conversion criteria still miss their bars (structural to grocery-heavy retail), and at a trailing P/E of 48.85x versus its own FY22-26 average of about 34.84x the stock trades well above its recent history.",
    file: "companies/walmart.html"
  },

  {
    slug: "costco",
    name: "Costco Wholesale Corporation",
    ticker: "NASDAQ: COST",
    sector: "Consumer Defensive",
    industry: "Membership Warehouse Retail",
    subIndustry: "Wholesale Clubs & E-Commerce",
    tags: [],
    dateFeatured: "2026-09-10",
    price: "$1,056.83",
    score: "9 / 14",
    martinero: 64,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 10.1, prior: 8.2 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q1 FY2027", growth: 12.7 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "The standing counterexample to Walmart's thin-merchandise-margin model: Costco prices goods near cost to drive membership renewals, and membership fees (1.9% of FY2026 revenue) equal about 51% of operating income. Q1 FY2027 net sales rose 12.7% to $74.4B and FY2026 revenue grew 10.1% to $303.2B. FY2026 ROIC of 35.75% clears WACC and there is still net cash after a $13.3B special dividend, but at ~48.2x trailing earnings the stock sits slightly above its own rich five-year average.",
    file: "companies/costco.html"
  },

  {
    slug: "uber",
    name: "Uber Technologies, Inc.",
    ticker: "NYSE: UBER",
    sector: "Ride-Hailing, Delivery & Freight Platform",
    industry: "Transportation & Logistics",
    subIndustry: "Ride-Hailing & Delivery Platforms",
    tags: ["Autonomous Vehicles", "Platform/Marketplace"],
    dateFeatured: "2026-09-11",
    price: "$69.69",
    score: "6 / 14",
    martinero: 61,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "steady", recent: 18.3, prior: 18.0 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 9.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend); Gross Bookings grew 24% YoY the same quarter, a cleaner read on underlying demand
    blurb: "Ride-hailing and delivery platform that has turned profitable, now betting on aggregating autonomous vehicles from Waymo, WeRide, Nuro and ~30 other partners rather than building its own, the opposite path from Tesla's vertically-integrated robotaxi bet. Q3 2026 gross bookings grew 20% to $59.8B while reported revenue rose 9.6% on business-model accounting changes. GAAP profit is noisy, and the trailing P/E now sits above its own short history. A fraying Waymo relationship remains the central risk.",
    file: "companies/uber.html"
  },

  {
    slug: "byd",
    name: "BYD Company Limited",
    ticker: "HKEX: 1211 · OTC ADR: BYDDY",
    sector: "Electric Vehicles, Batteries & Auto Manufacturing",
    industry: "Consumer Discretionary",
    subIndustry: "Electric Vehicles & Battery Manufacturing",
    tags: ["Geopolitically Critical"],
    dateFeatured: "2026-09-12",
    price: "$8.05",
    score: "8 / 14",
    martinero: 61,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "decelerating", recent: 3.46, prior: 29.02 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 13.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend); H1 2026 revenue fell 7.13% YoY
    blurb: "World's largest EV/PHEV maker by volume (4.6M NEVs in 2025, overtaking Tesla) and its own Blade Battery supplier, but the scorecard reads very differently from fellow China battery-maker CATL. Revenue compounded near 39%/year since FY2021, yet consolidated operating margin is just 4.20% and free cash flow swung to -¥97.7B in FY2025 on an overseas capex surge. H1 2026 revenue fell 7.1% YoY in the domestic price war, then Q3 2026 revenue rebounded 13.6% on a 137% jump in exports, though it missed consensus. Clears growth, market share, ROIC/WACC, net cash, entry multiple, founder ownership and margin stability; misses operating margin, FCF growth/conversion, market concentration, share count trend and capex intensity.",
    file: "companies/byd.html"
  },

  {
    slug: "hitachi",
    name: "Hitachi, Ltd.",
    ticker: "TSE: 6501 · OTC ADR: HTHIY",
    sector: "Diversified Industrial / Digital Conglomerate",
    industry: "Industrials",
    subIndustry: "Diversified Industrials & Digital Systems",
    tags: [],
    dateFeatured: "2026-09-13",
    price: "¥4,962",
    score: "7 / 14",
    martinero: 63,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 8.21, prior: 0.56 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q2 FY2027", growth: 15.0 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Diversified Japanese industrial-to-digital conglomerate spanning rail systems, power grid/nuclear equipment, industrial IoT (Lumada) and digital engineering (GlobalLogic). Q2 FY2027 revenue rose 15% YoY to ¥2,904B with record adjusted EBITA, and full-year guidance was raised again, yet the shares fell about 10% after the results and now sit about 18% below February's all-time high. FY2026 revenue grew 8.21% and net income 30.31%. Clears EBIT/FCF growth, net cash, FCF conversion, share count trend, capex intensity and margin stability; misses reflect years of deliberate divestiture (Hitachi Metals, Hitachi Astemo) that flatten the 5-year revenue CAGR and distort the P/E history, plus a fragmented competitive position with no #1/#2 spot and no founder or insider stake.",
    file: "companies/hitachi.html"
  },

  {
    slug: "shopify",
    name: "Shopify Inc.",
    ticker: "NYSE: SHOP · TSX: SHOP",
    sector: "E-Commerce Infrastructure & Merchant Platform Software",
    industry: "Technology",
    subIndustry: "E-Commerce Platform Software",
    tags: [],
    dateFeatured: "2026-09-14",
    price: "$142.57",
    score: "11 / 14",
    martinero: 82,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 30.14, prior: 25.78 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q3 2026", growth: 31.6 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "Canadian e-commerce infrastructure platform (storefronts, payments, fulfillment, POS) that posted +31.6% YoY revenue growth in Q3 2026 with real operating leverage, though the shares fell about 9% on the print after a consensus miss. One of the stronger scorecards on this site — net cash, near-zero capex, ROIC well above cost of capital — but operating margin (16.42%) still misses the 20% bar and GAAP earnings are distorted by the 2023 Deliverr/Flexport writedown, so valuation is scored on P/FCF instead of trailing P/E. IMPORTANT: the 'entry multiple' criterion is Met only relative to Shopify's own trading history — at about 69x FCF the stock is still priced for a lot of future growth.",
    file: "companies/shopify.html"
  },

  {
    slug: "reliance-industries",
    name: "Reliance Industries Limited",
    ticker: "NSE: RELIANCE · BSE: 500325",
    sector: "Diversified Conglomerate — Refining/Petrochemicals, Retail & Telecom",
    industry: "Industrials",
    subIndustry: "Diversified Conglomerate (Energy, Retail & Telecom)",
    tags: ["Family-Controlled"],
    dateFeatured: "2026-09-15",
    price: "₹1,190.00",
    score: "7 / 14",
    martinero: 57,                    // Martinero Index (weighted 1-100 score, see About)
    momentum: { status: "accelerating", recent: 9.59, prior: 7.06 },  // revenue growth, most recent FY vs prior FY (non-scored)
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 27.8 },  // latest reported quarter revenue YoY (non-scored, separate from annual trend)
    blurb: "India's largest private-sector conglomerate: the Jamnagar O2C refining/petrochemicals engine, Reliance Retail (India's largest retailer) and Jio (India's #1 telecom carrier) under one roof, with the Ambani family/promoter group holding roughly 50.5%. Q2 FY2027 gross revenue hit a record ₹3.62 lakh crore (+27.8% YoY), driven by O2C, while Retail profit fell. Clears net debt/EBITDA, valuation-vs-history, share count and insider ownership; misses are the growth and profitability criteria this framework weighs most heavily, with revenue/EBIT CAGR near 11% and an 11.5% consolidated operating margin.",
    file: "companies/reliance-industries.html",
    personalNote: "Reliance is the first Indian company I've run through this checklist, and it's a good test of whether the framework travels outside the US and Europe. It's genuinely three or four businesses under one roof — the original Jamnagar refining and petrochemicals engine, India's largest retailer, and Jio, now India's dominant telecom carrier, on the verge of what would be India's biggest-ever IPO after Jio Platforms just got SEBI approval for a roughly ₹37,700 crore listing. The Ambani family and promoter entities control just over half the company (~50.5%, recently increased, not reduced), which is about as concentrated as insider ownership gets on this site — reassuring for alignment, though it's also one family effectively controlling a company that touches national telecom and energy infrastructure. The checklist is fairly unforgiving here: revenue and EBIT have both compounded around 11% a year, comfortably below my 15% growth bar, and the consolidated operating margin (11.5%) looks thin next to the software and pharma names on this site — though that's really an artifact of blending a low-margin refining business with much higher-margin retail and telecom units, something one number can't show. What I do like: the balance sheet is genuinely conservative for a company spending this much on capex (net debt/EBITDA under 1x), the share count is flat (the 2024 bonus issue was a split, not dilution), and the stock itself has gone essentially nowhere in five years even as earnings grew roughly 31% — either a value opportunity or a sign the market already suspects growth is slowing before the trailing numbers show it. I don't currently hold any India exposure myself."
  },

  {
    slug: "colliers",
    name: "Colliers International Group Inc.",
    ticker: "NASDAQ: CIGI · TSX: CIGI",
    sector: "Commercial Real Estate Services & Investment Management",
    industry: "Real Estate",
    subIndustry: "Commercial Real Estate Services",
    tags: ["Family-Controlled"],
    dateFeatured: "2026-09-16",
    price: "$92.89",
    score: "4 / 14",
    martinero: 43,
    momentum: { status: "accelerating", recent: 15.3, prior: 11.2 },
    quarterYoY: { period: "Q3 2026", growth: 11.9 },
    blurb: "A genuine top-5 global commercial real estate services firm, differentiated by Investment Management (Harrison Street) and Engineering (Englobe, Ayesa), now roughly 41% of revenue. Q3 2026 revenue grew 12% (Engineering +33%, brokerage +5%), but management cut 2026 growth guidance to low-teens. EBIT has been essentially flat since FY2021, ROIC misses its own cost of capital, and net debt/EBITDA sits at 3-4x funding the acquisition strategy. Co-founder Jay Hennick's ownership and dual-class voting control give real founder alignment.",
    file: "companies/colliers.html",
    personalNote: "Colliers is a useful stress test of the checklist on a services business. The growth headline is real — revenue's still compounding at a double-digit clip — but this framework is built to look past that, and what it finds underneath is less comfortable: EBIT hasn't actually grown since FY2021 even as revenue grew nearly 8% a year, meaning the M&A that's driving growth has been diluting margin, not adding to it. ROIC doesn't clear even the stock's own auto-computed cost of capital. What I do like: capex is minimal, gross margin has actually held up, and Jay Hennick's ownership plus dual-class voting structure gives him genuine, durable skin in the game — rare among the CRE peers I ran alongside this one. The stock's down over 40% in a year, which has pulled the multiple well below its own average, but a chunk of that 'cheapness' is a shrinking earnings base, not a pure bargain."
  },

  {
    slug: "huscompagniet",
    name: "HusCompagniet A/S",
    ticker: "Nasdaq Copenhagen: HUSCO",
    sector: "Homebuilding — Single-Family Detached Houses",
    industry: "Consumer Discretionary",
    subIndustry: "Homebuilders",
    tags: [],
    dateFeatured: "2026-09-18",
    price: "DKK 25.20",
    score: "3 / 14",
    martinero: 22,
    momentum: { status: "accelerating", recent: 28.7, prior: -3.5 },
    quarterYoY: { period: "Q3 2026", growth: 2.7 },
    blurb: "Denmark's clear #1 single-family homebuilder (~22% share, more than double #2), but one of the lowest scorers on this site. Revenue, EBIT and FCF are all negative on a 5-year CAGR basis after the 2022 rate-hike downturn, ROIC doesn't cover its cost of capital, and net debt/EBITDA is 4.4x on the company's Q3 measure. Capex is minimal (asset-light, builds on customer-owned land). Q3 2026 revenue grew only 2.7% (backlog -21%) though EBIT turned positive at DKK 21m, and three legacy B2B contracts keep margins depressed into 2027.",
    file: "companies/huscompagniet.html",
    personalNote: "HusCompagniet is the smallest, most speculative name I've put on this site so far — a Danish homebuilder trading at DKK 29.50, down about 30% over the past year, with a Martinero Index of just 24/100. I'm not dressing this up as a quality compounder: revenue, EBIT and FCF are all negative on a 5-year CAGR basis, ROIC doesn't come close to covering its cost of capital, and net debt/EBITDA has climbed to nearly 7x — though that's really an earnings problem, not a debt problem, since net debt itself is at a 5-year low. What keeps me curious: they're genuinely #1 in Danish detached houses by a wide margin, capex is almost nothing because they build on customer-owned land, and the 2025-26 volume recovery looks real — revenue's up 25-30% the last several quarters. The catch is three legacy B2B contracts eating the P&L, and management itself says margins don't normalize until after 2027. That's a long time to wait on a thin, illiquid stock with no dividend. This isn't a pick — it's a name I'm tracking to see if the market position and asset-light model eventually show up in the numbers once the bad contracts roll off."
  },

  {
    slug: "cbre",
    name: "CBRE Group, Inc.",
    ticker: "NYSE: CBRE",
    sector: "Commercial Real Estate Services & Investment Management",
    industry: "Real Estate",
    subIndustry: "Commercial Real Estate Services",
    tags: [],
    dateFeatured: "2026-09-16",
    price: "$122.88",
    score: "5 / 14",
    martinero: 34,
    momentum: { status: "accelerating", recent: 13.4, prior: 12.0 },
    quarterYoY: { period: "Q3 2026", growth: 12.7 },
    blurb: "The clear #1 global commercial real estate services firm by revenue and investment-sales volume (25% share, 15th consecutive year at #1), and Q3 2026 revenue grew 12.7% with Core EPS up 28%. But it is the clearest example on this site of growth without profitability: revenue is up ~46% since FY2021 while EBIT is lower than then. Operating margin has thinned every year (5.6%→3.2%), ROIC misses its cost of capital, and leverage has climbed from near-zero to ~4x EBITDA on this page's basis. Insider ownership is negligible (<1%), unlike Colliers' founder-controlled structure.",
    file: "companies/cbre.html",
    personalNote: "CBRE is the scale leader of the group by a wide margin — genuinely #1, not a close call — which makes the margin story more interesting, not less. Revenue's grown nearly 46% in four years and EBIT is actually lower than where it started; that's not a company struggling to grow, it's a company where growth and profitability have become disconnected, which is exactly the kind of thing a growth-only view would miss entirely. Capex is minimal and the entry multiple sits right at its own five-year average, so there's no real discount being offered for the profitability problem. No founder or concentrated insider stake here either, unlike Colliers — CBRE is a fully institutionally-run business at this point. I don't hold this one."
  },

  {
    slug: "cushman-wakefield",
    name: "Cushman & Wakefield plc",
    ticker: "NYSE: CWK",
    sector: "Commercial Real Estate Services & Investment Management",
    industry: "Real Estate",
    subIndustry: "Commercial Real Estate Services",
    tags: [],
    dateFeatured: "2026-09-16",
    price: "$13.30",
    score: "1 / 14",
    martinero: 24,
    momentum: { status: "accelerating", recent: 8.9, prior: -0.5 },
    quarterYoY: { period: "Q3 2026", growth: 7.7 },
    blurb: "The weakest scorer of the group. Revenue is only marginally above FY2021 levels after a two-year decline through the 2022-23 rate-hike downturn, EBIT is still below its FY2021 level, and net debt/EBITDA runs the highest of the peer set at ~4-4.3x. Q3 2026 revenue grew 8% to $2.81B with adjusted EPS up 28%, but insider ownership is negligible (0.82%) and the balance sheet remains the main constraint.",
    file: "companies/cushman-wakefield.html",
    personalNote: "The clearest 'show me' story of the CRE batch. Revenue's only just recovered to above FY2021 levels, EBIT still hasn't, and the leverage — already the highest-risk balance sheet among the peers I looked at — hasn't come down with the recovery. It's genuinely accelerating right now (FY2025 revenue growth flipped from negative to nearly 9%), so this could be the early innings of a real turnaround, or it could be a cyclical bounce off a very low base. Insider ownership is essentially nil, so there's no founder conviction here to lean on either way. Lowest score of the group, and the balance sheet is the reason why — worth watching the deleveraging path, not worth owning yet on what's in front of me."
  },

  {
    slug: "savills",
    name: "Savills plc",
    ticker: "LSE: SVS",
    sector: "Commercial Real Estate Services & Investment Management",
    industry: "Real Estate",
    subIndustry: "Commercial Real Estate Services",
    tags: [],
    dateFeatured: "2026-09-16",
    price: "£9.76",
    score: "5 / 14",
    martinero: 33,
    momentum: { status: "decelerating", recent: 6.1, prior: 7.4 },
    quarterYoY: { period: "H1 2026", growth: 9.0 },
    blurb: "UK-headquartered and the smallest of this batch by revenue — genuinely more a strong #5-6 globally than a confident top-5, despite sitting in the same competitive set as CBRE, JLL, Colliers and Cushman & Wakefield. The standout strength is the balance sheet: run far more conservatively than the US roll-up peers, with net cash on an ex-lease basis. EBIT declined over the FY21-25 window (a genuine -12% CAGR) before recovering post-2023, and ROIC sits right at the edge of its assumed cost of capital.",
    file: "companies/savills.html",
    personalNote: "Savills is the odd one out in this batch — smaller, UK-listed, and run with a noticeably more conservative balance sheet than the American names. No founder or family control, but also none of the aggressive leverage that shows up at Colliers and especially Cushman & Wakefield. The FY21-25 window was rougher than the headline suggests: EBIT actually fell over that span before recovering, and the recovery itself is decelerating slightly quarter to quarter rather than accelerating. I sized it honestly as a #5-6 global player rather than forcing a top-5 story just to fit the batch — it doesn't have CBRE's or JLL's scale, but it also doesn't carry their debt. A smaller, cleaner balance sheet with weaker growth — a real trade-off, not a clear win either way."
  },

  {
    slug: "jll",
    name: "Jones Lang LaSalle Incorporated",
    ticker: "NYSE: JLL",
    sector: "Commercial Real Estate Services & Investment Management",
    industry: "Real Estate",
    subIndustry: "Commercial Real Estate Services",
    tags: [],
    dateFeatured: "2026-09-16",
    price: "$366.83",
    score: "6 / 14",
    martinero: 44,
    momentum: { status: "decelerating", recent: 11.5, prior: 12.9 },
    quarterYoY: { period: "Q3 2026", growth: 11.8 },
    blurb: "The strongest scorer of the Big 5 CRE batch. The standout is the balance sheet, with net debt/EBITDA of about 1.3-1.6x, well under the 2x bar. Q3 2026 revenue rose 12% to $7.28B with adjusted EPS up 50% and full-year guidance raised. FCF conversion (83%) and a trailing P/E below its own five-year average (PEG about 0.67) support the score, while margin is the thinnest of the group at 4.5%.",
    file: "companies/jll.html",
    personalNote: "Of the five commercial real estate names I ran through the checklist this week — Colliers, CBRE, Cushman & Wakefield, Savills and this one — JLL comes out on top, and it's not close. It's the only one of the group that actually clears the leverage bar outright, converts free cash flow at a real rate, and trades at a genuine discount to its own trading history rather than a discount that's mostly a shrinking earnings base in disguise. That doesn't mean it's a strong business in absolute terms — margin is still the thinnest of the group, EBIT has barely grown since FY2021, and gross margin has eroded a touch more than I'd like. But relative to CBRE's growth-without-profit problem, Colliers' and Cushman & Wakefield's leverage, this is the one balance sheet in the group I'd actually trust through a downturn. Picking it as today's highlight less because it's a great business and more because, of this specific peer set, it's the one that would worry me least."
  },

  {
    slug: "booking-holdings",
    name: "Booking Holdings Inc.",
    ticker: "NASDAQ: BKNG",
    sector: "Online Travel Agency / Travel Platform",
    industry: "Consumer Discretionary",
    subIndustry: "Online Travel & Booking Platforms",
    tags: [],
    dateFeatured: "2026-09-17",
    price: "$159.58",
    score: "12 / 14",
    martinero: 89,
    momentum: { status: "accelerating", recent: 13.4, prior: 11.1 },
    quarterYoY: { period: "Q3 2026", growth: -1.3 },
    blurb: "The dominant global online travel platform (Booking.com, Priceline, Kayak, Agoda, OpenTable). Q3 2026 gross bookings grew 10% and room nights 7%, but reported revenue fell 1% because of a $900M FTC-related reduction. Adjusted revenue grew 9%. Margins are excellent (35% operating), buybacks are aggressive ($2.1B in the quarter) and leverage is low. The scorecard stays at 12 of 14, with negligible insider ownership and a competitive market the only misses. Management guided Q4 growth down on Middle East disruption.",
    file: "companies/booking-holdings.html",
    personalNote: "Booking.com is one of my favorite platforms to just dream away on — scrolling through hotels in places I have no concrete travel plans for, half-building a trip I'm not booking. For years the one thing that kept me from ever buying it just for fun was the share price — it used to trade north of $4,000/share, a number that's psychologically hard to click 'buy' on even when you know that's not a rational reason to skip a stock. A 25-for-1 split in April 2026 brought it down to a normal-looking $171 and change, so that barrier is technically gone now. But it turns out I didn't need the vibes-only excuse anyway: the fundamentals are surprisingly strong, making this a rational buy on its own merits too. 12 of 14 criteria met, Martinero Index of 89 — one of the highest scores on the whole site. Worth knowing before reading too much into the growth numbers: COVID first crushed travel demand, then triggered a sharp reopening snap-back (+56% revenue growth in FY2022 alone), so the FY21-25 CAGR is inflated by that low base — the cleaner FY22-25 read is still good (mid-teens revenue, low-20s EBIT growth) just less dramatic than the headline number, and that specific source of volatility should be behind the stock now that the reopening cycle is years past. What actually convinced me is the valuation: trailing P/E is sitting at roughly half its own five-year average, and the PEG ratio comes in around 0.9 — genuinely below 1.0, not just inside the 1.0-2.0 'reasonably priced growth' band I went in expecting to find. Margins are excellent, it's been buying back stock aggressively for years, capex is basically nothing, and leverage is low. The two real knocks: almost no insider ownership (0.2% — fully institutional since the Priceline-to-Booking-Holdings rename in 2018, no founder at the wheel) and a genuinely competitive market, with Expedia, Airbnb and China's Trip.com Group all pushing back hard. Neither is a dealbreaker, but they're why this isn't a perfect score. Bottom line: a platform I already loved turns out to also be one of the better-priced growth compounders on this whole list."
  },

  {
    slug: "nintendo",
    name: "Nintendo Co., Ltd.",
    ticker: "TYO: 7974 · OTC ADR: NTDOY",
    sector: "Video Games — Console Hardware & First-Party Software",
    industry: "Consumer Discretionary",
    subIndustry: "Interactive Entertainment",
    tags: [],
    dateFeatured: "2026-09-18",
    price: "¥8,773",
    score: "7 / 14",
    martinero: 55,
    momentum: { status: "accelerating", recent: 98.6, prior: -30.3 },
    quarterYoY: { period: "H1 FY2027 (Apr-Sep 2026)", growth: -12.1 },
    blurb: "A genuine mid-pack score, and honestly a fun pick more than a screaming value case. Switch 2 nearly doubled FY2026 revenue (+98.6%) but hardware-launch economics crushed margins (gross 61.0%→39.3%, operating 35.0%→15.6%). In H1 FY2027 sales fell 12.1% to ¥966B as hardware shipments dropped 37%, yet operating profit rose 49% to ¥216.5B on software mix and a one-off tariff refund. Zero debt, a ¥2.2T net cash pile and steady buybacks are real positives, while insider/founder ownership under 1% is the clear miss.",
    file: "companies/nintendo.html",
    personalNote: "I picked Nintendo the way I picked Booking Holdings — not because a screen flagged it, but because I've been playing Mario and Zelda since I was a kid and wanted to see what the checklist actually says about it. The honest answer: it's a genuine mixed bag, and this happens to be about the worst fiscal year to look at it in. Nintendo just launched Switch 2 (June 2025), and hardware launch years are structurally brutal on this framework — revenue nearly doubled to ¥2,313.1B (+98.6%) as tens of millions of new consoles shipped, but gross margin collapsed from 61.0% to 39.3% and operating margin fell to 15.6% (from 35.0% just four years ago) because early-cycle hardware sells at thin or negative margins before the high-margin software attach rate catches up. That single dynamic is why revenue CAGR, EBIT CAGR, FCF CAGR and the margin-stability criterion all land as misses despite Switch 2 objectively outselling the PS5 at launch. What isn't a launch-year artifact: Nintendo carries zero debt and a ¥2.2T net cash pile, buybacks have quietly shrunk the share count by roughly 11% over five years, capex is essentially nothing since Nintendo doesn't manufacture its own hardware, and at a trailing P/E of roughly 19.75x the stock actually sits modestly below its own five-year average multiple. The clear miss, and the one that matters most for a 'beloved brand' thesis: insider and founder ownership is under 1% — the Yamauchi family's direct control ended after Hiroshi Yamauchi's 2013 death, and Nintendo today is fully institutionally owned, not founder-run. Net: 7 of 14 criteria met, Martinero Index 55/100 — middle of the pack, not a standout. This is sentiment more than a screaming value case right now; the checklist mildly likes the balance sheet and the valuation, is neutral on the market position, and actively dislikes this specific fiscal year's growth and margin trend. An honest, unglamorous result for a stock I picked mostly because I love the games."
  },

  {
    slug: "spotify",
    name: "Spotify Technology S.A.",
    ticker: "NYSE: SPOT",
    sector: "Audio Streaming Platform",
    industry: "Communication Services",
    subIndustry: "Music & Audio Streaming",
    tags: [],
    dateFeatured: "2026-09-21",
    price: "$599.74",
    score: "11 / 14",
    martinero: 86,
    momentum: { status: "decelerating", recent: 9.65, prior: 18.31 },
    quarterYoY: { period: "Q3 2026", growth: 16.3 },
    blurb: "The clear #1 global audio streaming platform (306M Premium subscribers, 788M MAU, ~31-32% global share). Q3 2026 revenue was EUR 4.97B (+16% YoY, +14% constant currency), with a record Q3 gross margin of 33.0%, operating income of EUR 672M and free cash flow of EUR 735M. It scores 86/100 with 11 of 14 criteria met: net cash, minimal capex, FCF conversion above 100% and an entry multiple below its own short history. Buybacks of $1.1B this year now offset employee-equity dilution. The +120% EBIT and +80% FCF CAGRs are base-effect noise, because real profitability is only about two years old.",
    file: "companies/spotify.html",
    personalNote: "I use Spotify every day — it's the soundtrack to basically everything I do, from commuting to working to falling asleep to a playlist. So when I say this is a 'fun' pick, I mean it: I picked this company because I love the product, not because I screened for a strong score first. What actually surprised me running the numbers is that the checklist likes it more than I expected — 86/100, 11 of 14 criteria met. But I don't want to oversell that. The two scariest-looking numbers on this dashboard (+120% EBIT CAGR, +80% FCF CAGR) are basically noise: Spotify was losing money or barely breaking even for most of the last five years, and those huge percentages are just what happens when you divide a real number by a number that used to be near zero. The actual story is simpler and, I think, more honest: Spotify spent years proving the subscription model could work at scale, and only in the last two years has it actually shown it can make real money doing it — healthy margins, strong free cash flow, a clean net-cash balance sheet. That's a good story. It's just a much shorter track record of actual profitability than the headline growth rates make it look like, and I'd rather be straight about that than let a two-year hot streak convince me this is a proven compounder yet. Daniel Ek and Martin Lorentzon still controlling roughly 70% of the vote gives me some comfort that the founders have skin in the game for the long haul, even though their economic ownership has been diluted down to about a quarter of the company. I'm not making a buy call here — I just like using the product, and it turns out the numbers aren't embarrassing either, which isn't always true when I pick a 'fun' one.",
    noteUpdate: "Q3 2026 is in: revenue EUR 4.97B (+16%), record Q3 gross margin of 33.0%, operating income of EUR 672M and free cash flow of EUR 735M, with 306M Premium subscribers. The score stays 11 of 14 (Martinero 86).",
  },

  {
    slug: "coreweave",
    name: "CoreWeave, Inc.",
    ticker: "NASDAQ: CRWV",
    sector: "AI Cloud Infrastructure / GPU-as-a-Service",
    industry: "Technology",
    subIndustry: "AI Cloud Infrastructure",
    tags: [],
    dateFeatured: "2026-09-22",
    price: "$53.13",
    score: "4 / 14",
    martinero: 29,
    momentum: { status: "decelerating", recent: 167.9, prior: 736.0 },
    quarterYoY: { period: "Q3 2026", growth: 168.0 },
    blurb: "The largest pure-play 'neocloud' GPU-as-a-service provider, IPO'd at $40 in March 2025 and now trading about 71% below its June 2025 high. Q3 2026 revenue rose 168% to $3.66B with backlog at $132.5B, and management raised full-year revenue guidance to $13.0-13.3B. Everything else on the scorecard still breaks down: GAAP net loss of $709M, free cash flow around -$20B TTM, capex of roughly 280% of revenue, net debt/EBITDA near 12x and shares outstanding up ~46% in a year. The share price drop leaves the EV/EBITDA multiple (17.6x) below its one prior reference point, the only criterion that improved.",
    file: "companies/coreweave.html"
  },

  {
    slug: "microstrategy",
    name: "Strategy Inc. (formerly MicroStrategy)",
    ticker: "NASDAQ: MSTR",
    sector: "Leveraged Bitcoin Treasury (legacy Enterprise Software)",
    industry: "Technology",
    subIndustry: "Corporate Bitcoin Treasury",
    tags: [],
    dateFeatured: "2026-09-22",
    price: "$111.62",
    score: "2 / 14",
    martinero: 13,
    momentum: { status: "accelerating", recent: 2.97, prior: -6.61 },
    quarterYoY: { period: "Q3 2026", growth: -2.6 },
    blurb: "Not really a software dashboard anymore. Strategy's ~$47B market value is driven almost entirely by its ~849,000 BTC treasury, funded by convertible debt and heavy share issuance (+274% share count since FY2021). Q3 2026 revenue was $125.4M (-2.6% YoY) while a $20.9B bitcoin fair-value gain produced $19.5B of GAAP net income, a swing that says more about bitcoin than the software. mNAV has slipped to roughly 0.75x (estimate) from a historical premium, and the stock fell about 35% from mid-September to mid-November, with press reports of an MSCI index removal. Almost every traditional criterion simply isn't built for a company like this.",
    file: "companies/microstrategy.html"
  },

  {
    slug: "reddit",
    name: "Reddit, Inc.",
    ticker: "NYSE: RDDT",
    sector: "Online Community & Content Platform",
    industry: "Communication Services",
    subIndustry: "Social Media & Community Platforms",
    tags: [],
    dateFeatured: "2026-09-22",
    price: "$90.34",
    score: "10 / 14",
    martinero: 71,
    momentum: { status: "decelerating", recent: 53.0, prior: 61.1 },
    quarterYoY: { period: "Q3 2026", growth: 53.0 },
    blurb: "The clear #1 online forum/community discussion platform (~84% share of Google forum search results), about two and a half years into life as a public company (IPO'd March 2024 at $34, now ~2.7x that after a roughly two-thirds drop from its 52-week high). Q3 2026 revenue was $895M (+53% YoY, GAAP net income $283M, 45% Adj. EBITDA margin) and net cash is about $3.0B, but growth is decelerating (69% to 61% to 53%) and US daily users fell 2%. Q4 guidance of $1.00-1.03B in revenue and weaker search traffic sent the stock down about 29% on Oct 30; it trades at about 18x trailing earnings with a PEG near 0.5. Misses: rising share count (+5.9% in FY2025, partly offset by buybacks) and thin direct insider ownership (2.95%).",
    file: "companies/reddit.html",
    personalNote: "I picked Reddit as a long-time user — I've been reading and posting on the site for years — and wanted to see what the checklist says now that it's two and a half years into life as a public company. The picture is genuinely strong. Revenue has compounded at roughly 46% a year since FY2021 ($484.9M → $2,203M), and FY2025 was Reddit's first full year of solid GAAP profitability: a 20.07% operating margin, up from deep losses every year before it. The one asterisk on the growth numbers is FY2024, when a one-time $534.7M stock-based comp charge tied to IPO vesting pushed operating income to -$560.6M even as revenue kept climbing — that single item is why EBIT and FCF CAGR both come out mathematically undefined ('n/m', a loss-to-profit sign flip) rather than a clean percentage. Strip that out and the underlying trend is a real, durable swing to profitability: free cash flow went from -$132.5M (FY2021) to $684.2M (FY2025), a 154.8% FCF-to-EBIT conversion rate. The balance sheet is close to debt-free ($2.45B net cash), capex is next to nothing (0.3% of revenue), and today's trailing P/E (37.0x) sits at roughly a 55% discount to the only comparable data point available, FY2025's 82.2x reading, with a PEG ratio around 0.59. Where the checklist pushes back: share count is still rising (+5.9% in FY2025 alone, from ongoing RSU issuance) and direct insider/officer ownership is a modest 2.95% — Steve Huffman's often-cited 24.8% SEC-reported stake is mostly shared voting power tied to a pre-IPO voting agreement with Advance Publications, not shares he personally owns. Net: 10 of 14 criteria met, Martinero Index 71/100 — a genuinely strong scorecard for a two-year-old public company, with dilution and ownership structure as the honest counterweights to an otherwise clean growth-and-margin story.",
    noteUpdate: "Q3 2026 is in: revenue $895M (+53%), GAAP net income $283M. Growth is decelerating, and Q4 guidance of $1.00-1.03B and weaker search traffic sent the shares down about 29% on 30 Oct. The score stays 10 of 14 (Martinero 71).",
  },

  {
    slug: "compass-pathways",
    name: "Compass Pathways plc",
    ticker: "NASDAQ: CMPS",
    sector: "Healthcare",
    industry: "Biotechnology",
    subIndustry: "Psychedelic-Assisted Therapeutics",
    tags: ["Speculative Growth", "Pre-Revenue", "Clinical-Stage Biotech"],
    dateFeatured: "2026-09-24",
    price: "$13.75",
    score: "2 / 14",
    martinero: 53,
    blurb: "Clinical-stage psychedelic-therapy biopharma whose COMP360 psilocybin just cleared two pivotal Phase 3 trials in treatment-resistant depression with an FDA rolling NDA review underway — a binary, pre-revenue, heavily diluted bet (+36.6% share count in the past year) on a H1 2027 launch. Almost every growth and profitability criterion on this site's checklist is N/A pending approval, not failed outright, which is why the Martinero Index (53/100) sits meaningfully above the raw 2/14 tally.",
    file: "companies/compass-pathways.html"
  },

  {
    slug: "helus-pharma",
    name: "Helus Pharma, Inc.",
    ticker: "NASDAQ: HELP",
    sector: "Healthcare",
    industry: "Biotechnology",
    subIndustry: "Psychedelic-Derived Neuropsychiatric Therapeutics (Clinical-Stage)",
    tags: ["Speculative Growth", "Pre-Revenue", "Clinical-Stage Biotech"],
    dateFeatured: "2026-09-24",
    price: "$13.02",
    score: "3 / 14",
    martinero: 47,
    blurb: "Formerly Cybin (NYSE American: CYBN), renamed Helus Pharma and uplisted to Nasdaq in Jan 2026. Racing toward a Q4 2026 Phase 3 readout for HLP003 (deuterated psilocybin, FDA Breakthrough Therapy, adjunctive MDD) against roughly a one-year cash runway — the heaviest share dilution of any name in this site's small psychedelics batch (+103% shares outstanding in the past year), partly offset by real open-market insider buying from co-founders Paul Glavine and Eric So in Aug-Sep 2026.",
    file: "companies/helus-pharma.html"
  },

  {
    slug: "gh-research",
    name: "GH Research PLC",
    ticker: "NASDAQ: GHRS",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Clinical-Stage Biopharmaceuticals / Psychedelic-Derived CNS Therapeutics",
    tags: ["Speculative Growth", "Pre-Revenue", "Clinical-Stage Biotech"],
    dateFeatured: "2026-09-24",
    price: "$25.96",
    score: "3 / 14",
    martinero: 56,
    blurb: "Dublin-based clinical-stage biotech developing GH001, an inhaled 5-MeO-DMT-derived treatment for depression with striking Phase 2b data (73% 6-month remission, published in JAMA Psychiatry) but no Phase 3 readout yet. Pre-revenue and binary-catalyst by nature, though genuine co-founder ownership (~24.5%) and a clean, debt-free balance sheet ($362M net cash) are real positives on an otherwise mostly-N/A scorecard.",
    file: "companies/gh-research.html"
  },

  {
    slug: "tilray",
    name: "Tilray Brands, Inc.",
    ticker: "NASDAQ: TLRY · TSX: TLRY",
    sector: "Consumer Staples",
    industry: "Cannabis",
    subIndustry: "Cannabis Cultivation, Processing & Beverage-Alcohol",
    tags: ["Speculative", "Heavy Dilution", "Cannabis"],
    dateFeatured: "2026-09-24",
    price: "$2.72",
    score: "3 / 14",
    martinero: 38,
    momentum: { status: "accelerating", recent: 11.5, prior: 4.1 },
    quarterYoY: { period: "Q1 FY2027 (Aug 2026)", growth: 22.7 },
    blurb: "A real, ~$963M-TTM-revenue cannabis-and-craft-beverage-alcohol company: record Q1 FY2027 revenue of $257.1M (+22.7%, BrewDog-driven) and ~30% gross margin, but a GAAP net loss of $40.0M. Relentless share dilution (even after the Dec 2025 1-for-10 reverse split), deeply negative ROIC and a history of goodwill writedowns keep it out of quality-compounder territory. The shares sit at their 52-week low, down roughly 76% over the trailing year.",
    file: "companies/tilray.html"
  },

  {
    slug: "definium-therapeutics",
    name: "Definium Therapeutics, Inc.",
    ticker: "NASDAQ: DFTX",
    sector: "Healthcare",
    industry: "Biopharmaceuticals",
    subIndustry: "Clinical-Stage Psychedelic/CNS Therapeutics",
    tags: ["Speculative Growth", "Pre-Revenue", "Clinical-Stage Biotech"],
    dateFeatured: "2026-09-24",
    price: "$37.65",
    score: "2 / 14",
    martinero: 25,
    blurb: "Formerly Mind Medicine (MindMed), renamed Definium Therapeutics in 2026. Late-stage, pre-revenue biotech whose DT120 (an oral, orally-disintegrating LSD tablet) posted positive Phase 3 data in both generalized anxiety disorder and major depressive disorder through Sep 2026, with FDA Breakthrough Therapy status and an NDA filing planned for 2027. A binary, event-driven bet backed by $1.05B in net cash — but only 2 of 14 scorecard criteria are met, since almost every growth/profitability/valuation criterion is genuinely N/A with zero product revenue.",
    file: "companies/definium-therapeutics.html",
    personalNote: "Psychedelics-based medicine is one of the more interesting emerging categories in biotech right now, and Definium is the most advanced name in it — Phase 3 data in hand for LSD in both GAD and MDD, FDA Breakthrough Therapy status, and a clean $1B+ net cash position to fund the NDA filing. I'm featuring it today less as a standalone conviction pick and more as the anchor of a small basket I've put together to track this space: Compass Pathways, Helus Pharma and GH Research alongside it on the psychedelics side, plus Tilray for cannabis exposure. Nearly every name in that basket fails almost the entire checklist by its nature — no revenue, no EBIT, nothing to compound yet — and that's not a flaw in the framework, it's just what a binary, pre-approval biotech looks like before a drug either gets approved or doesn't. I don't currently own any of these five. This is me tracking a category I find genuinely interesting, not a real position, and I'll be upfront about that distinction whenever these names come up."
  },

  {
    slug: "constellation-software",
    name: "Constellation Software Inc.",
    ticker: "TSX: CSU",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Vertical Market Software (Diversified Serial Acquirer)",
    tags: ["Serial Acquirer", "Founder-Built", "Low Dilution"],
    dateFeatured: "2026-09-25",
    price: "CAD 3,361.46",
    score: "11 / 14",
    martinero: 89,
    momentum: { status: "accelerating", recent: 17.7, prior: 15.5 },
    quarterYoY: { period: "Q3 2026", growth: 19.0 },
    blurb: "A decentralized, three-decade compounder of ~1,000+ niche vertical-market software businesses, acquired and held permanently. Q3 2026 revenue grew 19% to ~$3.5bn, but organic growth was only 2% and net income was flat at $212M. It has a wide ROIC-vs-cost-of-capital spread, an essentially flat share count and net debt/EBITDA near 1.3x. The stock has recovered to about 35% below its 2025 high after the AI-moat selloff and founder Mark Leonard's exit from the President role. Misses: operating margin versus the 20% bar, market concentration and modest direct insider ownership.",
    file: "companies/constellation-software.html",
    personalNote: "Constellation Software is the answer to a question I get asked a lot in different forms: is there a real business that can compound at 15%+ a year for five years without taking on speculative, story-stock risk? CSU is about as close as I've found. It's not exciting — a Toronto-based holding company buying and permanently keeping mission-critical but deeply boring software businesses across hundreds of tiny niches, run by operators who never have to worry about a competitor showing up because most of these markets are too small for anyone else to bother building for. That's the whole moat: nobody wants to compete for a library-software contract worth a few hundred thousand dollars a year, but a few hundred thousand of those add up. The scorecard backs it up better than almost anything else on this site — 11 of 14 criteria met, a Martinero Index of 89, essentially no dilution in years, and a return on capital that dwarfs its cost of capital by a wide margin. The stock is down about 45% from its 2025 high, partly on generic 'AI will eat legacy enterprise software' fears that I don't think really apply to a portfolio this fragmented and mission-critical, and partly because founder Mark Leonard stepped back from President for health reasons in late 2025. I don't own this yet, but it's now on my shortlist — the real risks are a very high per-share price that makes position-sizing awkward, and a growth engine that depends on continuing to find and integrate good acquisitions at sensible prices, which gets harder as the company gets bigger. Still, of everything I've looked at recently, this is the one that made me want to actually go do more homework rather than just publish the dashboard and move on."
  },

  {
    slug: "kering",
    name: "Kering SA",
    ticker: "EPA: KER",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Turnaround"],
    dateFeatured: "2026-09-26",
    price: "€178.12",
    score: "4 / 14",
    martinero: 33,
    quarterYoY: { period: "Q3 2026", growth: 0.0 },
    blurb: "Gucci-owner Kering is in a severe multi-year earnings collapse, not a distortion. Q3 2026 revenue was flat reported (-1% comparable), with Gucci -4% reported and -6% comparable, and the shares fell ~17% on the release to a multi-year low. Group operating margin has more than halved since 2021 (28.4% to 11.1%) and ROIC is below a reasonable cost of capital. Non-Gucci houses and Eyewear have grown and gross margins have held up. After a roughly 75% decline from the 2021 peak, forward P/E is now slightly below its own FY21-25 average. Pinault family (Artémis) ownership is ~42.3%.",
    file: "companies/kering.html"
  },

  {
    slug: "richemont",
    name: "Compagnie Financière Richemont SA",
    ticker: "SIX: CFR",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Founder-Controlled"],
    dateFeatured: "2026-09-26",
    price: "CHF 172.95",
    score: "8 / 14",
    martinero: 62,
    quarterYoY: { period: "H1 FY2027 (Apr-Sep 2026)", growth: 15.7 },
    blurb: "The Swiss luxury conglomerate behind Cartier and Van Cleef & Arpels, with a net-cash balance sheet (EUR 7.7B at Sep 2026) and a dual-class structure that gives the Rupert family ~10% of economic ownership but ~50.6% of voting control. H1 FY2027 (six months to 30 Sep 2026) sales were EUR 12.3B, up 16% reported and 17% at constant rates, with Q2 +13% cc. Jewellery Maisons rose 19% cc and Watchmakers 10% cc. Operating profit rose 33% to EUR 3.1B (EUR 2.9B excluding one-time tariff items), and a one-off FY2023 YNAP charge still distorts that year's P/E.",
    file: "companies/richemont.html"
  },

  {
    slug: "burberry",
    name: "Burberry Group plc",
    ticker: "LSE: BRBY",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Turnaround"],
    dateFeatured: "2026-09-26",
    price: "1,171.50p",
    score: "4 / 14",
    martinero: 32,
    quarterYoY: { period: "H1 FY2027 (Sep 2026)", growth: 6.0 },
    blurb: "British heritage luxury house mid-turnaround. A self-inflicted 'ultra-luxury' repositioning cratered sales and margins (FY2025 operating margin 1.06%) and forced a dividend suspension in 2024, still not reinstated. Under CEO Joshua Schulman, 'Burberry Forward' is delivering: H1 FY2027 revenue grew 6% with five straight quarters of positive comparable sales and a return to reported operating profit (£54m vs a £18m loss). Real progress, not yet a full repair, and still one of the weaker scorers in this luxury batch.",
    file: "companies/burberry.html"
  },

  {
    slug: "moncler",
    name: "Moncler S.p.A.",
    ticker: "BIT: MONC",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Founder-Controlled"],
    dateFeatured: "2026-09-26",
    price: "€42.66",
    score: "9 / 14",
    martinero: 73,
    quarterYoY: { period: "9M 2026", growth: 3.0 },
    blurb: "One of the stronger, more disciplined operators in luxury: clear #1 in luxury outerwear (Moncler brand plus Stone Island), with operating margin held in a 28-30% band every year since FY2021 and a net-cash balance sheet. Growth has slowed, with 9M 2026 revenue +6% at constant FX but Q3 flat as European tourist flows and local demand softened (Asia +15%). Held back by that deceleration and a fragmented competitive backdrop, not by operating weakness. Chairman/CEO Remo Ruffini remains a controlling shareholder.",
    file: "companies/moncler.html"
  },

  {
    slug: "brunello-cucinelli",
    name: "Brunello Cucinelli S.p.A.",
    ticker: "BIT: BC",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Founder-Controlled"],
    dateFeatured: "2026-09-26",
    price: "€80.80",
    score: "7 / 14",
    martinero: 62,
    quarterYoY: { period: "Q3 2026", growth: 13.5 },
    blurb: "Founder-controlled 'King of Cashmere' with ten straight years of revenue growth (+18.6% 5-yr CAGR) and expanding gross margins (84.1% to 91.4%). Q3 2026 revenue grew 13.5% at constant FX and 2026 guidance was raised to about 12%. It trades at a real discount to its own 5-year P/E history (trailing 39.85x vs 59.5x average). Capex intensity is elevated (6.4% to 9.1% of revenue) because it owns 94 of 124 stores plus its Solomeo campus, a deliberate real-estate strategy. Brunello Cucinelli controls about 50-51% via an irrevocable trust.",
    file: "companies/brunello-cucinelli.html"
  },

  {
    slug: "hermes",
    name: "Hermès International SCA",
    ticker: "EPA: RMS",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Luxury Goods & Fashion",
    tags: ["Founder-Controlled"],
    dateFeatured: "2026-09-26",
    price: "€1,362.50",
    score: "10 / 14",
    martinero: 79,
    momentum: { status: "steady", recent: 15.5, prior: 15.5 },
    quarterYoY: { period: "Q3 2026", growth: 5.5 },
    blurb: "The Birkin-and-Kelly house that deliberately makes less than the world wants — a 41.0% H1 operating margin, zero net debt (~€9.9B net cash), and a founder family (the Dumas/Guerrand/Puech branches, consolidated via the H51 holding company) that has controlled it since 1837, holding ~66.7% of capital and ~78.6% of voting rights. Q3 2026 revenue was €4.10B (+4.3% at constant rates, slower than H1, with leather goods +10.8% but ready-to-wear and watches down), and the stock is down roughly 41% from its 2025 high on a sector-wide luxury de-rating — revenue CAGR is still a clean +15.5% (FY21-25). The two misses (FCF CAGR, FCF conversion) trace to elevated leather-workshop capex from vertical integration, a structural trait rather than a red flag.",
    file: "companies/hermes.html",
    personalNote: "Hermès is the purest example I've found on this site of a business that simply refuses to grow as fast as demand would let it, on purpose, and gets rewarded for it anyway. Most luxury names eventually chase volume — more stores, more product drops, more accessible price points — and it erodes the brand over time; you can see exactly that story play out in Kering's Gucci and in Burberry's last few years, both built this week alongside Hermès as direct comparisons. Hermès has never done that. Birkin and Kelly bags stay capped well below what the company could sell, waitlists run for years, and the result is a 41% operating margin that would be a rounding error for almost any other consumer-goods company. The family control appeals to me too — descendants of the founder still hold roughly two-thirds of the company through a holding vehicle called H51, and that kind of multi-generational patience is a real reason a brand doesn't get milked for a decade of quick earnings. The stock is down about 41% from its 2025 high, which on the surface sounds alarming, but the dashboard shows revenue still compounding at a clean 15%+ and margins holding — this reads much more like a sector-wide luxury re-rating (institutional money rotating out of expensive luxury names generally) than anything specific going wrong at Hermès itself. I don't currently own it, and it's never been what I'd call cheap, but of the six luxury names I looked at together this week, this is the one I'd actually want to own for the next decade, not just admire from the sidelines."
  },

  {
    slug: "adt",
    name: "ADT Inc.",
    ticker: "NYSE: ADT",
    sector: "Industrials",
    industry: "Security Services",
    subIndustry: "Home & Business Alarm Monitoring",
    tags: ["Recurring Revenue", "Leveraged Buyout Legacy"],
    dateFeatured: "2026-09-28",
    price: "$9.87",
    score: "8 / 14",
    martinero: 63,
    quarterYoY: { period: "Q3 2026", growth: 3.9 },
    blurb: "The dominant incumbent in US home/business alarm monitoring (~30% share, ~5x the next competitor) — 26% EBIT margins and 98% FCF conversion, but low growth (~5% revenue CAGR) and leverage left over from its 2016 Apollo LBO (net debt/EBITDA 2.8x). Q3 2026 revenue grew 3.9% to $1,349M, and on Oct 29, 2026 ADT agreed to be acquired by Thrive Holdings for $10.00 per share in cash (expected to close Q1 2027), with FY2026 guidance withdrawn.",
    file: "companies/adt.html"
  },

  {
    slug: "securitas",
    name: "Securitas AB",
    ticker: "STO: SECU B",
    sector: "Industrials",
    industry: "Security Services",
    subIndustry: "Manned Guarding & Electronic Security",
    tags: ["Labor-Intensive", "Historical Parent of Verisure"],
    dateFeatured: "2026-09-28",
    price: "SEK 152.10",
    score: "6 / 14",
    martinero: 63,
    quarterYoY: { period: "Q3 2026", growth: 0.1 },
    blurb: "Global #2 in manned guarding and the historical parent of Verisure, which was Securitas's own alarm-monitoring arm until its 2006 spin-off. A structurally different, labor-intensive, thin-margin business (6.9% FY25 EBIT margin), not a recurring-subscriber compounder. Q3 2026 headline organic growth was 0% (3% excluding the SCIS shutdown) with an 8.2% operating margin.",
    file: "companies/securitas.html"
  },

  {
    slug: "prosegur",
    name: "Prosegur Compañía de Seguridad, S.A.",
    ticker: "BME: PSG",
    sector: "Industrials",
    industry: "Security Services",
    subIndustry: "Diversified Security & Cash Logistics",
    tags: ["Family-Controlled", "LatAm FX Exposure"],
    dateFeatured: "2026-09-28",
    price: "€2.90",
    score: "4 / 14",
    martinero: 54,
    quarterYoY: { period: "9M 2026", growth: 7.5 },
    blurb: "Verisure's most direct alarm-monitoring rival in Spain and Latin America, but Alarms is only ~5% of a much larger, family-controlled security conglomerate spanning guarding, cash logistics and outsourcing. 9M 2026 sales grew 7.5% to €3.9bn and net income 5.6%, though EBIT slipped 2.3% and margins stay structurally thin with real Argentina/Brazil currency risk.",
    file: "companies/prosegur.html"
  },

  {
    slug: "alarm-com",
    name: "Alarm.com Holdings, Inc.",
    ticker: "NASDAQ: ALRM",
    sector: "Technology",
    industry: "Security Services",
    subIndustry: "Smart-Home & Alarm SaaS Platform",
    tags: ["Capital-Light", "Platform Model"],
    dateFeatured: "2026-09-28",
    price: "$64.59",
    score: "10 / 14",
    martinero: 80,
    quarterYoY: { period: "Q3 2026", growth: 9.0 },
    blurb: "Licenses the cloud SaaS platform independent security dealers run on, with 66% gross margins, sub-2% capex and a net-cash balance sheet after repaying its 2026 convertible. Q3 2026 revenue grew 9.0% (SaaS and license also +9.0%, slowest of 2026) and guidance was raised, but growth is high-single-digit rather than 15%+. Not a Verisure/ADT competitor: it's the software layer one level up from the subscriber relationship.",
    file: "companies/alarm-com.html"
  },

  {
    slug: "verisure",
    name: "Verisure plc",
    ticker: "STO: VSURE",
    sector: "Industrials",
    industry: "Security Services",
    subIndustry: "Home & Business Alarm Monitoring",
    tags: ["Recurring Revenue", "PE-Backed", "Recent IPO"],
    dateFeatured: "2026-09-28",
    price: "€8.08",
    score: "7 / 14",
    martinero: 65,
    momentum: { status: "accelerating", recent: 13.0, prior: 9.0 },
    quarterYoY: { period: "Q3 2026", growth: 10.5 },
    blurb: "Europe's #1 monitored home-security alarm company, growing double-digit every quarter since its October 2025 IPO — but trading ~39% below its own offer price on lingering PE-era leverage and a fresh post-IPO sponsor overhang.",
    file: "companies/verisure.html",
    personalNote: "I built four competitor dashboards alongside this one on purpose, because the alarm-monitoring industry has genuinely different business models hiding under one label, and Verisure sits in an interesting spot among them. ADT is the leveraged US incumbent with similar economics but slower growth. Securitas is actually Verisure's own former parent — it spun the alarm-monitoring business out in 2006 as 'Securitas Direct,' and what's left at Securitas today is a much lower-margin guarding business, which tells you how much better the subscriber-monitoring model is than the labor-intensive one. Prosegur Alarmas is Verisure's most direct rival in Spain and Latin America, but it's a small piece of a diversified, family-run conglomerate. And Alarm.com is the odd one out — a capital-light software platform sitting a level above the subscriber relationship entirely, with better margins than any of the hardware-and-monitoring players including this one. Verisure itself is the purest expression of the direct-to-consumer subscriber model: #1 position in 13 of 17 markets, expanding margins, real double-digit growth. The reason it's not screening better is straightforward and worth being honest about — it's still carrying private-equity-era leverage (net debt/EBITDA around 2.7x, down from roughly 5x before the IPO) and it's trading nearly 40% below where Hellman & Friedman priced it just under a year ago, which reads to me as a fresh-IPO sponsor overhang more than a verdict on the business. I don't own this one yet. A single year of public trading history isn't much to judge a stock on, and I'd want to see the leverage keep coming down before I'd treat this as anything other than 'interesting and worth watching closely.'"
  }

  ,

  {
    slug: "deere",
    name: "Deere & Company",
    ticker: "NYSE: DE",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Agricultural & Farm Machinery",
    tags: ["Cyclical", "Precision Ag", "Caterpillar Peer"],
    dateFeatured: "2026-09-29",
    price: "$636.11",
    score: "6 / 14",
    martinero: 42,
    momentum: { status: "accelerating", recent: 4.4, prior: -11.7 },
    quarterYoY: { period: "Q4 FY2026", growth: -2.3 },
    blurb: "The world's #1 agricultural equipment maker, with a lightly indebted equipment business (~0.6x net debt/EBITDA) and a diluted share count down ~12% since FY2022. FY2026 revenue rose 4.4% to $47.7B, but large-ag sales fell 9%, the equipment margin slipped to 12.2% and net income was $4.86B. FY2027 guidance is $4.50-5.25B, and the shares trade at ~35x trailing earnings against a 21x fiscal-year-end average.",
    file: "companies/deere.html"
  },

  {
    slug: "komatsu",
    name: "Komatsu Ltd.",
    ticker: "TYO: 6301",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Construction & Mining Equipment",
    tags: ["Japan", "Mining", "Caterpillar Peer"],
    dateFeatured: "2026-09-29",
    price: "¥7,032",
    score: "5 / 14",
    martinero: 57,
    momentum: { status: "decelerating", recent: 0.7, prior: 6.2 },
    quarterYoY: { period: "Q2 FY2027", growth: 13.6 },
    blurb: "World #2 in construction and mining equipment with a clean balance sheet, a shrinking share count and no cross-shareholdings. Q2 FY2027 sales hit a record (+13.6%) and guidance was raised again, but operating income slipped 1.2% and margins are below peak, while the stock trades about 42% above its own 5-year average P/E. Reported growth is flattered by a weak yen.",
    file: "companies/komatsu.html"
  },

  {
    slug: "volvo-group",
    name: "AB Volvo (Volvo Group)",
    ticker: "STO: VOLV B",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Heavy Trucks & Construction Equipment",
    tags: ["Nordic", "Dividend Payer", "Caterpillar Peer"],
    dateFeatured: "2026-09-29",
    price: "SEK 353.60",
    score: "5 / 14",
    martinero: 50,
    momentum: { status: "decelerating", recent: -9.0, prior: -4.7 },
    quarterYoY: { period: "Q3 2026", growth: 8.0 },
    blurb: "Trucks-heavy Nordic cyclical (Volvo CE is a Caterpillar rival) with a net-cash industrial core, an Industrivärden-anchored register and a variable dividend (~3.7% yield). Q3 2026 sales rose 8% to SEK 119.5bn, the adjusted margin reached 12.3% (helped by US tariff refunds) and truck orders rose 26%. The shares trade about 44% above their own five-year average P/E.",
    file: "companies/volvo-group.html"
  },

  {
    slug: "cnh",
    name: "CNH Industrial N.V.",
    ticker: "NYSE: CNH",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Agricultural & Construction Machinery",
    tags: ["Cyclical", "Exor-Controlled", "Caterpillar Peer"],
    dateFeatured: "2026-09-29",
    price: "$12.49",
    score: "4 / 14",
    martinero: 23,
    quarterYoY: { period: "Q3 2026", growth: -1.0 },
    blurb: "The #2-#3 global ag-equipment maker (Case IH, New Holland) is at the trough of its cycle. Q3 2026 revenue was flat (-1%), and Industrial adj. EBIT margin rose to 5.5% on $109M of one-off tariff refunds, with a 2.9% margin for the first nine months. 2026 guidance was raised again, and a Kobelco joint venture for Construction was announced. A rich P/E on depressed earnings and a negative ROIC-versus-WACC keep the score low.",
    file: "companies/cnh.html"
  },

  {
    slug: "caterpillar",
    name: "Caterpillar Inc.",
    ticker: "NYSE: CAT",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Heavy Machinery & Power Systems",
    tags: ["Cyclical Compounder", "AI Data-Center Power", "Buybacks"],
    dateFeatured: "2026-09-29",
    price: "$600.20",
    score: "7 / 14",
    martinero: 60,
    momentum: { status: "accelerating", recent: 4.3, prior: -3.4 },
    quarterYoY: { period: "Q3 2026", growth: 17.3 },
    blurb: "Cyclical compounder with a record ~$78B backlog and an AI data-center power tailwind. Q3 2026 sales rose 17% to $20.7B at a 20.4% operating margin, and the share count is down ~16% since FY21 on buybacks. Guidance was held rather than raised, and the stock sold off about 27% from September to ~$600, leaving it at ~1.2x its own 5-year average P/E (estimate).",
    file: "companies/caterpillar.html",
    personalNote: "Caterpillar is the classic 'good business, demanding price' problem. The scorecard likes the things that make it durable: a services and aftermarket business that smooths the cycle, a share count that has shrunk about 16% in five years through buybacks, ME&T free cash flow around $9.5B a year, and a genuinely new demand source in data-center power generation. What it does not like is the entry price. The stock trades at roughly 1.8x its own five-year average P/E, and revenue growth over five years is single-digit, well below the 15% bar this site uses. That is why it lands at 7 of 14 rather than higher. I built Deere, Komatsu, Volvo and CNH alongside it on purpose: Deere and CNH are the same cycle seen from agriculture, Komatsu is the closest like-for-like rival, and Volvo shows the trucks-heavy version. Caterpillar scores best of the five, but 'best of a cyclical peer group' is a low bar, and the honest read is that a lot of the good news is already in the price. I don't own it."
  }

  ,

  {
    slug: "kuehne-nagel",
    name: "Kuehne+Nagel International AG",
    ticker: "SIX: KNIN",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Freight Forwarding & Logistics",
    tags: ["Cyclical", "Asset-Light", "Controlling Shareholder"],
    dateFeatured: "2026-10-01",
    price: "CHF 234.10",
    score: "7 / 14",
    martinero: 41,
    momentum: { status: "decelerating", recent: -1.3, prior: 4.0 },
    quarterYoY: { period: "Q3 2026", growth: 22.0 },
    blurb: "Swiss asset-light freight forwarder and global #1 in sea and air volumes. Q3 2026 net turnover rose ~22% and EBIT 53% to CHF 435m, with every unit contributing and Air EBIT up 84%. FY2026 recurring EBIT guidance was raised again to CHF 1.5-1.6bn. Strong ROIC and a ~53% controlling holder offset negative 5-year growth CAGRs and a rich trailing multiple (~28x).",
    file: "companies/kuehne-nagel.html"
  },

  {
    slug: "dhl-group",
    name: "DHL Group",
    ticker: "XETRA: DHL",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Freight Forwarding & Logistics",
    tags: ["Cyclical", "Recovery", "Buybacks"],
    dateFeatured: "2026-10-01",
    price: "€57.00",
    score: "4 / 14",
    martinero: 39,
    momentum: { status: "decelerating", recent: -1.6, prior: 3.0 },
    quarterYoY: { period: "Q3 2026 (prelim)", growth: 12.4 },
    blurb: "Global logistics leader spanning express, forwarding, contract logistics and German mail. Earnings are recovering strongly (Q2 EBIT +30%, FY26 guidance raised, buyback up to €6.5B), but flat FY21–25 growth, 2.8x leverage and a re-rated 17x P/E keep the score modest.",
    file: "companies/dhl-group.html"
  },

  {
    slug: "ch-robinson",
    name: "C.H. Robinson Worldwide",
    ticker: "NASDAQ: CHRW",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Freight Forwarding & Logistics",
    tags: ["Cyclical", "Asset-Light", "Dividend Grower"],
    dateFeatured: "2026-10-01",
    price: "$147.96",
    score: "8 / 14",
    martinero: 48,
    momentum: { status: "decelerating", recent: -8.4, prior: 0.7 },
    quarterYoY: { period: "Q3 2026", growth: 29.5 },
    blurb: "Asset-light US freight broker and #1 US brokerage by gross revenue. Its Lean AI automation has cut headcount about 11% and lifted operating income even as revenue and gross profit shrank. Returns are excellent (ROIC 21.9%), but the stock trades at about 28x trailing earnings against a ~23.5x five-year average.",
    file: "companies/ch-robinson.html"
  },

  {
    slug: "expeditors",
    name: "Expeditors International of Washington",
    ticker: "NYSE: EXPD",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Freight Forwarding & Logistics",
    tags: ["Cyclical", "Asset-Light", "Net Cash", "Buybacks"],
    dateFeatured: "2026-10-01",
    price: "$184.64",
    score: "6 / 14",
    martinero: 45,
    momentum: { status: "decelerating", recent: 4.4, prior: 14.0 },
    quarterYoY: { period: "Q3 2026", growth: 42.0 },
    blurb: "Asset-light, net-cash freight forwarder with a 57% ROIC, capex under 0.5% of revenue and a share count down 24% since 2021. Q2 2026 revenue jumped 32%, but revenue is still 33% below its FY2021 peak and the stock trades at 27x earnings versus a 19x five-year average.",
    file: "companies/expeditors.html"
  },

  {
    slug: "dsv",
    name: "DSV A/S",
    ticker: "CPH: DSV",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Freight Forwarding & Logistics",
    tags: ["Cyclical", "Acquisition-Driven", "Asset-Light"],
    dateFeatured: "2026-10-01",
    price: "DKK 1,215.50",
    score: "6 / 14",
    martinero: 46,
    momentum: { status: "accelerating", recent: 48.0, prior: 10.8 },
    quarterYoY: { period: "Q3 2026", growth: 12.1 },
    blurb: "The world's largest freight forwarder after the DB Schenker deal, asset-light with about 1% capex and 83% FCF conversion, but FY2025's 48% revenue jump is mostly acquired. Post-deal ROIC is below WACC (7.2% vs 7.9%), leverage is 2.7x with buybacks paused, and the stock sits 36% below its 52-week high.",
    file: "companies/dsv.html"
  },

  {
    slug: "toyota",
    name: "Toyota Motor Corp.",
    ticker: "NYSE: TM",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "Japan", "Hybrids"],
    dateFeatured: "2026-10-06",
    price: "$196.79",
    score: "7 / 14",
    martinero: 63,
    momentum: { status: "steady", recent: 5.5, prior: 6.5 },
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 8.6 },
    blurb: "Toyota is the world's largest automaker by volume (including Daihatsu and Hino), with a net-cash industrial balance sheet and a large captive finance arm. FY2026 (year to March 2026) revenue rose 5.5% to 50.7T yen, but tariffs and costs cut operating income about 21% to 3.77T yen. Q2 FY2027 revenue rose 8.6% and operating income about 34%, and on Nov 5 management raised FY2027 operating-income guidance to about 3.9T yen and expanded the buyback. The scorecard rests on industrial (non-financial services) figures, which show solid free cash flow but thin margins.",
    file: "companies/toyota.html"
  },
  {
    slug: "xiaomi",
    name: "Xiaomi Corporation",
    ticker: "HKEX: 1810",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Consumer Electronics & Smart EVs",
    tags: ["Autos", "China", "Founder-Controlled"],
    dateFeatured: "2026-10-06",
    price: "HK$24.12",
    score: "6 / 14",
    martinero: 57,
    momentum: { status: "decelerating", recent: 24.97, prior: 35.04 },
    quarterYoY: { period: "Q3 2026", growth: -5.2 },
    blurb: "Xiaomi is a Beijing-based smartphone, consumer-IoT and internet-services group that launched an EV business in 2024 (SU7, YU7, and SkyNomad SUVs in 2026). FY2025 revenue was RMB 457.3B (+25.0% YoY) at a 22.3% gross margin and 7.1% standardised EBIT margin, with a net cash position. Q3 2026 revenue fell 5.2% YoY and adjusted net profit fell 56.8% as memory costs hit smartphones and the EV segment lost RMB 3.4B, leaving ROIC below the cost of capital.",
    file: "companies/xiaomi.html"
  },
  {
    slug: "general-motors",
    name: "General Motors Company",
    ticker: "NYSE: GM",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "Buybacks", "Cyclical"],
    dateFeatured: "2026-10-06",
    price: "$80.23",
    score: "6 / 14",
    martinero: 43,
    momentum: { status: "decelerating", recent: -1.3, prior: 9.1 },
    quarterYoY: { period: "Q3 2026", growth: 2.9 },
    blurb: "General Motors is the largest US automaker by sales, with a captive lender (GM Financial) and heavy buybacks that cut the share count about 40% since 2021. FY2025 revenue was $185.0B (-1.3%) and EBIT-adjusted $12.7B (6.9% margin), while adjusted automotive free cash flow reached $10.6B. Gross margin has slid from 13.5% to 10.7% in three years, and trailing GAAP P/E (~40x) is inflated by $7.2B of Q4 2025 EV charges versus a forward P/E near 5.8x.",
    file: "companies/general-motors.html"
  },
  {
    slug: "hyundai-motor",
    name: "Hyundai Motor Company",
    ticker: "KRX: 005380",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "South Korea", "Captive Finance"],
    dateFeatured: "2026-10-06",
    price: "₩318,000",
    score: "3 / 14",
    martinero: 31,
    momentum: { status: "steady", recent: 6.3, prior: 7.7 },
    quarterYoY: { period: "Q3 2026", growth: -3.4 },
    blurb: "South Korea's largest carmaker (Hyundai and Genesis brands, 4.14M vehicles in 2025), with a captive finance arm and a roughly one-third stake in Kia. Q3 2026 revenue fell 3.4% to ₩45.1T on strike-hit volume (-11.3%), while operating profit rose 5.5% to ₩2.68T (5.9% margin) off a tariff-depressed base, and FY2026 guidance was cut to a 5.5-6.5% margin and 4.0M units. The shares are about 59% below their 2026 high and trade at 13.7x trailing earnings, or about 11.0x (1.8x their five-year average) on a like-for-like basis.",
    file: "companies/hyundai-motor.html"
  },
  {
    slug: "ford",
    name: "Ford Motor Company",
    ticker: "NYSE: F",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "Family-Controlled", "Cyclical"],
    dateFeatured: "2026-10-06",
    price: "$12.75",
    score: "6 / 14",
    martinero: 37,
    momentum: { status: "decelerating", recent: 1.2, prior: 5.0 },
    quarterYoY: { period: "Q3 2026", growth: -2.0 },
    blurb: "Ford Motor Company is a Dearborn-based automaker selling Ford and Lincoln trucks, SUVs and vans through Ford Blue, Ford Pro and Model e, plus the Ford Credit captive lender. FY2025 revenue was a record $187.3B (+1.2%), but Company-adjusted EBIT was $6.8B (3.6% margin) and Company-adjusted FCF was $3.5B. Q3 2026 revenue fell 2.0% YoY to $49.5B while adjusted EBIT rose 3% to $2.7B, and full-year adjusted EBIT guidance was narrowed to $10.5-11B.",
    file: "companies/ford.html"
  },
  {
    slug: "porsche-ag",
    name: "Porsche AG",
    ticker: "Xetra: P911",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Luxury Sports Cars",
    tags: ["Autos", "Luxury", "Controlled Company"],
    dateFeatured: "2026-10-06",
    price: "€47.52",
    score: "5 / 14",
    martinero: 34,
    momentum: { status: "decelerating", recent: -9.5, prior: -1.1 },
    quarterYoY: { period: "Q3 2026", growth: -7.5 },
    blurb: "Dr. Ing. h.c. F. Porsche AG is the Stuttgart sports-car maker (911, Cayenne, Macan, Taycan) and a Volkswagen Group company, listed in September 2022 with VW and Porsche SE holding all the voting shares. In the first nine months of 2026 revenue fell 5.9% to €25.3B while operating profit recovered to €1.74B (6.9% margin) from €0.04B, but Q3 slipped to a 4.8% margin on 7.5% lower revenue. FY2026 guidance was confirmed and automotive net liquidity is €8.2B.",
    file: "companies/porsche-ag.html"
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz Group AG",
    ticker: "Xetra: MBG",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Premium Automakers",
    tags: ["Autos", "Premium", "Net Cash (Industrial)"],
    dateFeatured: "2026-10-06",
    price: "€38.69",
    score: "5 / 14",
    martinero: 29,
    momentum: { status: "decelerating", recent: -9.2, prior: -4.5 },
    quarterYoY: { period: "Q3 2026", growth: -4.5 },
    blurb: "Stuttgart-based premium carmaker (Mercedes-Benz, AMG, Maybach, Sprinter vans) with a captive finance arm, and a pure-play cars and vans company since the Dec 2021 Daimler Truck spin-off. Q3 2026 revenue fell 4.5% to €30.7B, adjusted Group EBIT fell 15% to €1.78B (Cars adjusted return on sales 2.5%) and 2026 guidance was cut again on China, but the industrial business still holds about €31B of net cash and has cut its share count about 14% since FY2021. The stock trades near its 52-week low at about 6.8x trailing earnings.",
    file: "companies/mercedes-benz.html"
  },
  {
    slug: "honda",
    name: "Honda Motor Co., Ltd.",
    ticker: "Tokyo: 7267",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Automobiles & Motorcycles",
    tags: ["Autos", "Japan", "Turnaround"],
    dateFeatured: "2026-10-06",
    price: "¥1,687.5",
    score: "4 / 14",
    martinero: 33,
    momentum: { status: "decelerating", recent: 0.5, prior: 6.2 },
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 12.9 },
    blurb: "World's largest motorcycle maker, plus automobiles and captive financial services. FY2026 (year to Mar 2026) was its first annual operating loss since listing (-¥414.3B) on ¥1.58T of EV-related charges. Q1 FY2027 delivered a record ¥530.7B operating profit, Q2 FY2027 revenue rose 12.9% but operating profit fell to ¥117.9B after ¥484.8B of new EV charges, and FY2027 guidance was raised to ¥780B. The industrial arm holds ¥3.3T of net cash and the share count is down about 25% since FY2022.",
    file: "companies/honda.html"
  },
  {
    slug: "volkswagen",
    name: "Volkswagen AG",
    ticker: "Xetra: VOW3",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "Germany", "Restructuring"],
    dateFeatured: "2026-10-06",
    price: "€69.58",
    score: "6 / 14",
    martinero: 37,
    momentum: { status: "steady", recent: -0.8, prior: 0.7 },
    quarterYoY: { period: "Q3 2026", growth: -6.3 },
    blurb: "Volkswagen Group is the world's second-largest carmaker by volume, with Volkswagen, Audi, Porsche, Skoda, SEAT/Cupra, Traton and a large captive finance arm. Q3 2026 revenue fell 6.3% to €75.3B and the operating result was a €5.9B loss after €7.8B of special items, mainly a €6.4B Porsche goodwill write-down; the nine-month margin before special items was 3.8%. 2026 guidance is an operating margin of up to 1%, and Automotive net liquidity is €33.0B.",
    file: "companies/volkswagen.html"
  },
  {
    slug: "bmw",
    name: "BMW Group (Bayerische Motoren Werke AG)",
    ticker: "Xetra: BMW",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Premium Automakers",
    tags: ["Autos", "Premium", "Family-Controlled"],
    dateFeatured: "2026-10-06",
    price: "€54.22",
    score: "6 / 14",
    martinero: 38,
    momentum: { status: "steady", recent: -6.3, prior: -8.4 },
    quarterYoY: { period: "Q3 2026", growth: -5.8 },
    blurb: "BMW Group is a German premium carmaker (BMW, MINI, Rolls-Royce, BMW Motorrad) with a captive finance arm. FY2025 revenue was €133.5B (-6.3%) at a 7.4% group EBIT margin, and 2026 Automotive EBIT margin guidance was cut to 1-3% on China weakness and tariffs. The industrial business holds more than €44B of net financial assets, and the Quandt family controls about 47% of the shares.",
    file: "companies/bmw.html"
  },
  {
    slug: "kia",
    name: "Kia Corporation",
    ticker: "KRX: 000270",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "South Korea", "Net Cash"],
    dateFeatured: "2026-10-06",
    price: "₩109,100",
    score: "6 / 14",
    martinero: 50,
    momentum: { status: "steady", recent: 6.2, prior: 7.7 },
    quarterYoY: { period: "Q3 2026", growth: 10.1 },
    blurb: "Kia is the Seoul-listed carmaker about 35% owned by Hyundai Motor, selling roughly 3 million vehicles a year with a growing hybrid and EV mix. Q3 2026 revenue rose 10.1% to ₩31.6T and operating profit 24.3% to ₩1.82T (5.8% margin), but only because US tariff costs fell; profit was down 30.8% on Q2 and management said 2026 profitability will miss its target. It holds net cash of about ₩19.5T, roughly 46% of its market cap.",
    file: "companies/kia.html"
  },
  {
    slug: "stellantis",
    name: "Stellantis N.V.",
    ticker: "Euronext Milan: STLAM · NYSE: STLA",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Mass-Market Automakers",
    tags: ["Autos", "Turnaround", "Cyclical"],
    dateFeatured: "2026-10-06",
    price: "€3.99",
    score: "4 / 14",
    martinero: 22,
    momentum: { status: "accelerating", recent: -2.2, prior: -17.2 },
    quarterYoY: { period: "Q3 2026", growth: 1.0 },
    blurb: "Stellantis was formed in January 2021 from the FCA and PSA merger and owns Jeep, Ram, Peugeot, Fiat and Opel. Adjusted operating margin ran 12-13% in FY21-23, then fell to -0.5% in FY25 after €25.4B of unusual charges and a €22.3B net loss. H1 2026 shows a modest recovery (revenue +10%, margin 2.1%), with industrial net cash of €6.7B as the main cushion.",
    file: "companies/stellantis.html"
  },
  {
    slug: "geely",
    name: "Geely Automobile Holdings Ltd",
    ticker: "HKEX: 0175",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Chinese Automakers & EVs",
    tags: ["Autos", "China", "EV"],
    dateFeatured: "2026-10-06",
    price: "HK$14.95",
    score: "11 / 14",
    martinero: 80,
    momentum: { status: "decelerating", recent: 25.1, prior: 54.0 },
    quarterYoY: { period: "Q3 2026", growth: 10.0 },
    blurb: "Listed Geely Automobile Holdings (HKEX: 0175) owns the Geely, Lynk & Co, Zeekr and Galaxy brands. It is not the unlisted parent Geely Holding Group, which owns the Volvo Cars stake, Polestar and Lotus. Revenue grew about 36% a year over FY21-25 to RMB 345B and the company holds net cash, but operating margin is only 3.3%. Q3 2026 revenue rose 10% to a record RMB 99B and core profit rose 32%, driven by exports (+169% over nine months) while China's domestic car market contracts.",
    file: "companies/geely.html"
  },
  {
    slug: "rivian",
    name: "Rivian Automotive, Inc.",
    ticker: "NASDAQ: RIVN",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Electric Vehicles",
    tags: ["Autos", "Loss-Making", "Recent IPO"],
    dateFeatured: "2026-10-06",
    price: "$12.80",
    score: "3 / 14",
    martinero: 26,
    momentum: { status: "decelerating", recent: 8.4, prior: 12.1 },
    quarterYoY: { period: "Q3 2026", growth: 38.3 },
    blurb: "Loss-making US EV maker (R1 pickup/SUV, Amazon van, new R2 SUV) with a Volkswagen joint venture. Q3 2026 revenue rose 38% to a record $2.16B on record deliveries of 19,248, but the TTM operating margin is still -53%, TTM free cash flow is -$4.2B, and the share count is up about 62% since the 2021 IPO. Only revenue CAGR (a tiny-base effect), gross-margin improvement and a sliver of net cash ($71M) pass; EBIT, FCF, ROIC, capex and dilution all score zero.",
    file: "companies/rivian.html"
  },

  {
    slug: "nu-holdings",
    name: "Nu Holdings Ltd.",
    ticker: "NYSE: NU",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Digital Banking",
    tags: ["FinTech", "Digital Bank", "Emerging Markets"],
    dateFeatured: "2026-10-05",
    price: "$13.23",
    score: "10 / 14",
    martinero: 91,
    momentum: { status: "decelerating", recent: 26.8, prior: 48.7 },
    quarterYoY: { period: "Q3 2026", growth: 34.4 },
    blurb: "Latin America's largest digital bank, with 143M customers across Brazil, Mexico and Colombia and a new US launch. Q3 2026 net income was a record $1.09B with ROE at 32%, revenue growth slowed to 34%, and the stock trades near 17x trailing earnings. Rising 90+ day delinquencies (7.3%), Brazil political risk and the cash-flow checklist items that don't fit a bank are the main caveats.",
    file: "companies/nu-holdings.html"
  },

  {
    slug: "toast",
    name: "Toast, Inc.",
    ticker: "NYSE: TOST",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Restaurant POS & Payments Platform",
    tags: ["FinTech", "Restaurant Tech"],
    dateFeatured: "2026-10-05",
    price: "$33.68",
    score: "9 / 14",
    martinero: 75,
    momentum: { status: "decelerating", recent: 24.05, prior: 28.33 },
    quarterYoY: { period: "Q3 2026", growth: 21.3 },
    blurb: "Restaurant POS and payments platform that has swung from a $384M operating loss in 2022 to a $305M profit and $608M free cash flow in 2025, with $1.9B net cash. Q3 2026 revenue grew 21.3%, net income rose 61% and FY2026 guidance was raised again. The shares are about 9% below their 52-week high on ~20x forward earnings; GAAP operating margin was only 5% in FY2025 (7.2% TTM).",
    file: "companies/toast.html"
  },

  {
    slug: "block",
    name: "Block, Inc.",
    ticker: "NYSE: XYZ",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Payments & Fintech",
    tags: ["FinTech", "Bitcoin Exposure", "Dual-Class"],
    dateFeatured: "2026-10-05",
    price: "$73.53",
    score: "9 / 14",
    martinero: 66,
    momentum: { status: "decelerating", recent: 0.3, prior: 10.1 },
    quarterYoY: { period: "Q3 2026", growth: 9.9 },
    blurb: "Square plus Cash App: gross profit has more than doubled since 2021 and is still growing 20%+, with strong free cash flow, near-zero net debt and a 16x forward P/E. Reported revenue is distorted by bitcoin pass-through, GAAP margins are thin, and ROIC sits below cost of capital.",
    file: "companies/block.html"
  },

  {
    slug: "paypal",
    name: "PayPal Holdings, Inc.",
    ticker: "NASDAQ: PYPL",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Payment Processing",
    tags: ["FinTech", "Turnaround"],
    dateFeatured: "2026-10-05",
    price: "$56.81",
    score: "8 / 14",
    martinero: 64,
    momentum: { status: "decelerating", recent: 4.32, prior: 6.8 },
    quarterYoY: { period: "Q3 2026", growth: 2.0 },
    blurb: "Global digital-payments platform (PayPal, Venmo, Braintree) with 440M accounts, ROIC far above cost of capital, and a share count down 29% since 2021. Q3 2026 revenue grew only 2% and GAAP operating income fell 8% on restructuring charges, though the full-year non-GAAP EPS guide was raised to about $5.60. Insiders own almost nothing, and the stock trades at roughly 11x earnings after a reported Stripe/Advent bid collapsed in August.",
    file: "companies/paypal.html"
  },

  {
    slug: "affirm",
    name: "Affirm Holdings, Inc.",
    ticker: "NASDAQ: AFRM",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Buy Now Pay Later / Consumer Installment Lending",
    tags: ["FinTech", "Founder-Controlled", "Turnaround"],
    dateFeatured: "2026-10-05",
    price: "$59.44",
    score: "8 / 14",
    martinero: 62,
    momentum: { status: "decelerating", recent: 32.2, prior: 38.8 },
    quarterYoY: { period: "Q1 FY2027 (Sep 2026)", growth: 35.2 },
    blurb: "Largest US buy-now-pay-later network, with revenue compounding about 37% a year. Fiscal Q1 2027 revenue grew 35% to $1.26B and GAAP operating margin reached 14.8%, but credit provisions rose 59% and the stock is down about 34% from its August high. Growth, liquidity and margin trend score well. Thin margins, returns far below cost of capital, steady dilution and a funding-debt-financed loan book hold it back.",
    file: "companies/affirm.html"
  },

  {
    slug: "adyen",
    name: "Adyen N.V.",
    ticker: "Euronext: ADYEN",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Payment Processing",
    tags: ["FinTech", "Founder-Led", "Net Cash"],
    dateFeatured: "2026-10-05",
    price: "€837.20",
    score: "10 / 14",
    martinero: 74,
    momentum: { status: "decelerating", recent: 18.4, prior: 22.8 },
    quarterYoY: { period: "Q3 2026", growth: 23.0 },
    blurb: "Amsterdam-based global payments platform running online, in-store and embedded finance on one stack. Q3 2026 net revenue grew 23% (+22% cc) to EUR 738M on volume up 30%, but the 2026 EBITDA margin target was cut to 50% to fund faster investment. Almost no debt and strong cash conversion; the stock is down about 39% since end-2025.",
    file: "companies/adyen.html"
  },

  {
    slug: "ferrari",
    name: "Ferrari N.V.",
    ticker: "Euronext Milan: RACE",
    sector: "Consumer Discretionary",
    industry: "Automobiles",
    subIndustry: "Luxury Sports Cars",
    tags: ["Autos", "Luxury", "Founder-Family Controlled"],
    dateFeatured: "2026-10-06",
    price: "€341.20",
    score: "10 / 14",
    martinero: 78,
    momentum: { status: "decelerating", recent: 7.0, prior: 11.8 },
    quarterYoY: { period: "Q3 2026", growth: 7.4 },
    blurb: "Ferrari builds around 13,600 cars a year on purpose, with an order book that covers 2027, and earns a 29.5% EBIT margin and a 31% ROIC. Industrial net debt is close to zero, and Exor and the Piero Ferrari family hold about 32% of the shares. Growth is slowing (FY2025 revenue +7.0%), and capex runs at about 13% of revenue.",
    file: "companies/ferrari.html"
  },

  {
    slug: "cisco",
    name: "Cisco Systems",
    ticker: "NASDAQ: CSCO",
    sector: "Information Technology",
    industry: "Communications Equipment",
    subIndustry: "Networking & Communications Equipment",
    tags: ["Networking", "AI Infrastructure", "Dividend", "Cybersecurity"],
    dateFeatured: "2026-10-08",
    price: "$90.64",
    score: "7 / 14",
    martinero: 56,
    momentum: { status: "accelerating", recent: 11.8, prior: 5.3 },
    quarterYoY: { period: "Q1 FY2027 (Oct 2026)", growth: 24.4 },
    blurb: "Cisco is the largest Ethernet switch and enterprise networking vendor, with security, observability (Splunk) and a $15B services business. Q1 FY2027 revenue was a record $18.5B (+24%), networking grew 43%, and FY2027 guidance was raised to $74.8-75.8B with about $9B of hyperscaler AI revenue expected. The shares fell about 30% from the June record to $90.64 despite the beat, and now trade at about 24x trailing earnings, close to the roughly 23x own FY22-26 average.",
    file: "companies/cisco.html"
  },
  {
    slug: "hewlett-packard-enterprise",
    name: "Hewlett Packard Enterprise",
    ticker: "NYSE: HPE",
    sector: "Information Technology",
    industry: "Technology Hardware",
    subIndustry: "Enterprise Networking, Servers & AI Infrastructure",
    tags: ["Networking", "Servers", "AI Infrastructure", "Juniper Acquisition"],
    dateFeatured: "2026-10-08",
    price: "$50.92",
    score: "7 / 14",
    martinero: 57,
    momentum: { status: "accelerating", recent: 36.3, prior: 13.8 },
    quarterYoY: { period: "Q4 FY2026", growth: 50.3 },
    blurb: "Hewlett Packard Enterprise sells AI and enterprise servers and storage, runs a financing arm and, since buying Juniper Networks (closed July 2025), a large networking business. FY2026 revenue rose 36% to a record $46.7B, or 23% with Juniper counted in both years, and non-GAAP EPS doubled to $3.97. The stock is about 31% below its October high at roughly 17x trailing GAAP earnings, with gross margin expected to ease as AI-server volumes grow.",
    file: "companies/hewlett-packard-enterprise.html"
  },
  {
    slug: "celestica",
    name: "Celestica",
    ticker: "NYSE: CLS",
    sector: "Information Technology",
    industry: "Electronic Equipment",
    subIndustry: "Electronic Manufacturing Services (ODM Networking Hardware)",
    tags: ["AI Infrastructure", "Networking", "Contract Manufacturing", "Customer Concentration"],
    dateFeatured: "2026-10-08",
    price: "$201.80",
    score: "9 / 14",
    martinero: 70,
    momentum: { status: "accelerating", recent: 28.5, prior: 21.2 },
    quarterYoY: { period: "Q3 2026", growth: 82.5 },
    blurb: "Toronto-based design and manufacturing partner that builds 800G/1.6T Ethernet switches, servers and storage for hyperscalers, with revenue up from $5.6B in FY2021 to $12.4B in FY2025 and +83% YoY in Q3 2026 (record 8.5% adjusted operating margin). Margins are thin (11% gross) but ROIC is high, and the company holds net cash after a $3.45B August equity raise. The shares fell about 57% from their 52-week high to ~19x trailing earnings, about its own average, and three customers were 58% of FY2025 revenue.",
    file: "companies/celestica.html"
  },

  {
    slug: "arista-networks",
    name: "Arista Networks",
    ticker: "NYSE: ANET",
    sector: "Information Technology",
    industry: "Communications Equipment",
    subIndustry: "Data-Center Networking",
    tags: ["AI Infrastructure", "Networking", "Founder-Led", "Net Cash"],
    dateFeatured: "2026-10-08",
    price: "$178.48",
    score: "12 / 14",
    martinero: 87,
    momentum: { status: "accelerating", recent: 28.6, prior: 19.5 },
    quarterYoY: { period: "Q3 2026", growth: 58.5 },
    blurb: "Ethernet switches and software for the biggest cloud and AI data centers; second to NVIDIA in data-center Ethernet at about 21% share. Revenue has compounded at 32% a year to $9.0B (FY2025), and Q3 2026 revenue rose 58.5% to $3.66B at a 44.9% GAAP operating margin, with net cash. The shares trade at about 48x trailing earnings against a 43x own average, about 18% below the October high, and Microsoft and Meta were roughly 42% of FY2025 revenue.",
    file: "companies/arista-networks.html"
  },
  {
    slug: "kweichow-moutai",
    name: "Kweichow Moutai",
    ticker: "Shanghai: 600519",
    sector: "Consumer Staples",
    industry: "Beverages",
    subIndustry: "Premium Baijiu (Chinese Liquor)",
    tags: ["Baijiu", "Luxury & Scarcity", "State-Controlled", "China Consumer", "Dividend Payer"],
    dateFeatured: "2026-10-09",
    price: "¥1,532.00",
    score: "10 / 14",
    martinero: 73,
    momentum: { status: "decelerating", recent: -1.2, prior: 15.7 },
    quarterYoY: { period: "Q3 2026", growth: 3.1 },
    blurb: "Kweichow Moutai makes Feitian Moutai, China's most prestigious premium baijiu (liquor), and earns a roughly 66% operating margin with almost no debt. FY2025 brought its first annual decline in revenue (¥168.8B, -1.2%) and net profit (-4.5%); Q3 2026 returned to modest growth (revenue +3.1%, net profit +3.8%), leaving nine-month profit down 0.25%. The state (Guizhou SASAC) holds a controlling stake of about 54.5%, and foreign investors reach the shares through Stock Connect or A-share ETFs.",
    file: "companies/kweichow-moutai.html"
  },
  {
    slug: "sleep-number",
    name: "Sleep Number",
    ticker: "OTC: SNBRQ (delisted from Nasdaq: SNBR)",
    sector: "Consumer Discretionary",
    industry: "Household Durables",
    subIndustry: "Smart Beds (Sleep)",
    tags: ["Sleep", "Smart Beds", "Chapter 11", "Delisted"],
    dateFeatured: "2026-10-21",
    price: "$0.02",
    score: "3 / 14",
    martinero: 21,
    momentum: { status: "decelerating", recent: -16.1, prior: -10.9 },
    quarterYoY: { period: "Q1 2026", growth: -18.9 },
    blurb: "Sleep Number made adjustable-firmness smart beds with SleepIQ sleep tracking, sold mostly through about 600 company-owned stores. Sales fell from $2.19B in FY2021 to $1.41B in FY2025, and the company filed Chapter 11 on 12 June 2026. The business was sold to Sleep Country Canada for $529.5M in cash on 31 July 2026; the plan of liquidation became effective on 7 December 2026 and the common shares were cancelled without any distribution. Q1 2026 (-18.9% YoY) is the last reported quarter.",
    file: "companies/sleep-number.html"
  },
  {
    slug: "church-dwight",
    name: "Church & Dwight Co., Inc.",
    ticker: "NYSE: CHD",
    sector: "Consumer Staples",
    industry: "Household Products",
    subIndustry: "Household & Personal Care Staples",
    tags: ["Consumer Staples", "Household Products", "Dividend Growth", "Sleep (Divested)"],
    dateFeatured: "2026-10-21",
    price: "$105.96",
    score: "7 / 14",
    martinero: 50,
    momentum: { status: "decelerating", recent: 1.6, prior: 4.1 },
    quarterYoY: { period: "Q3 2026", growth: 1.0 },
    blurb: "Church & Dwight is a US consumer-staples company behind ARM & HAMMER, OxiClean, Batiste, TheraBreath and Hero. Revenue grew about 4.6% a year over FY2021-25 and free cash flow reached $1.09B, but GAAP operating income was flat because of two non-cash impairments. Its only sleep exposure, the sleep and melatonin gummies inside Vitafusion, was sold on 31 December 2025.",
    file: "companies/church-dwight.html"
  },
  {
    slug: "resmed",
    name: "ResMed",
    ticker: "NYSE: RMD",
    sector: "Health Care",
    industry: "Health Care Equipment",
    subIndustry: "Sleep Apnea & Respiratory Devices",
    tags: ["Sleep Apnea", "CPAP", "Medical Devices", "Dividend & Buyback"],
    dateFeatured: "2026-10-21",
    price: "$235.63",
    score: "12 / 14",
    martinero: 82,
    momentum: { status: "steady", recent: 9.9, prior: 9.8 },
    quarterYoY: { period: "Q1 FY2027", growth: 5.9 },
    blurb: "ResMed is the world's largest maker of CPAP machines and masks for obstructive sleep apnea. Sleep and Breathing Health was 88% of FY2026 revenue of $5.65B (+9.9%), and Q1 FY2027 revenue grew 5.9% (7% core constant currency) with FY2027 guidance unchanged. It has a 33.4% GAAP operating margin, net cash and $1.65B of free cash flow, and returned over $1.0B in Q1. The debate centres on GLP-1 drugs such as Zepbound and on Philips' US restrictions.",
    file: "companies/resmed.html"
  },
  {
    slug: "philips",
    name: "Koninklijke Philips N.V.",
    ticker: "Euronext Amsterdam: PHIA",
    sector: "Health Care",
    industry: "Health Care Equipment",
    subIndustry: "Health Technology (Imaging, Monitoring & Sleep)",
    tags: ["Turnaround", "Product Recall", "Sleep Apnea", "Medical Devices"],
    dateFeatured: "2026-10-21",
    price: "€27.32",
    score: "3 / 14",
    martinero: 33,
    momentum: { status: "steady", recent: -1.0, prior: -0.8 },
    quarterYoY: { period: "Q3 2026", growth: 2.1 },
    blurb: "Hospital-technology group that has shed lighting and appliances to become a pure health-technology company, but is still working through the 2021 Respironics sleep and respiratory recall and a 2024 FDA consent decree that bars new US sleep-device sales. Q3 2026 sales rose 2.1% (3% comparable) and the adjusted EBITA margin reached 13.0%, but a €288M provision for the US Department of Justice settlement cut reported operating income to €165M. Gross margin has recovered from 40.4% to 45.2% in three years, yet annual sales are flat, returns sit below the cost of capital, and at €27.32 the adjusted P/E is slightly above its own five-year average.",
    file: "companies/philips.html"
  },


  {
    slug: "hsbc",
    name: "HSBC Holdings plc",
    ticker: "LSE: HSBA",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Global Universal Banking",
    tags: ["Bank", "Global Banking", "Asia", "Wealth Management", "Dividend"],
    dateFeatured: "2026-10-25",
    price: "1,245.40p",
    score: "8 / 14",
    martinero: 56,
    momentum: { status: "accelerating", recent: 3.7, prior: -0.3 },
    quarterYoY: { period: "Q3 2026", growth: 6.0 },
    blurb: "HSBC is a London-headquartered global bank focused on Asia, the UK and international wholesale banking and trade finance. Q3 2026 (reported Oct 27) brought profit before tax of $9.6bn (+32% reported, +10% excluding notable items), revenue of $18.6bn (+5%), a cost/income ratio of 47.4%, annualised RoTE of 17.7%, CET1 of 13.9% and a further buyback of up to $1bn. The share price ended 2021 at 448.65p and closed at 1,245.40p (£12.45) on Nov 26, 2026.",
    file: "companies/hsbc.html"
  },
  {
    slug: "bnp-paribas",
    name: "BNP Paribas SA",
    ticker: "Euronext Paris: BNP",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banking, Insurance & Asset Management",
    tags: ["Bank", "Eurozone Banking", "Corporate & Investment Banking", "Insurance", "Dividend"],
    dateFeatured: "2026-10-25",
    price: "€90.64",
    score: "7 / 14",
    martinero: 50,
    momentum: { status: "steady", recent: 4.8, prior: 6.8 },
    quarterYoY: { period: "Q3 2026", growth: 9.5 },
    blurb: "BNP Paribas is France's largest bank and one of the two largest in the euro area by assets, with corporate and institutional banking, commercial and personal banking, and insurance and asset management. Q3 2026 revenues were €13.76bn (+9.5% YoY) and net income group share €3.46bn (+13.5%), with a 58.3% cost/income ratio and CET1 of 12.9% (including ~15bp for the Athlon acquisition). The 9M 2026 RoTE of 13.2% includes one-off gains, and a €1.3bn buyback was launched in November 2026.",
    file: "companies/bnp-paribas.html"
  },
  {
    slug: "banco-santander",
    name: "Banco Santander, S.A.",
    ticker: "Madrid: SAN",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Retail & Commercial Banking",
    tags: ["Bank", "Retail Banking", "Spain", "Latin America", "Dividend"],
    dateFeatured: "2026-10-25",
    price: "€10.44",
    score: "7 / 14",
    martinero: 54,
    momentum: { status: "decelerating", recent: -2.0, prior: 10.5 },
    quarterYoY: { period: "Q3 2026", growth: 8.8 },
    blurb: "Banco Santander is Spain's largest bank by assets, with retail and commercial banking in Spain, the UK, Brazil, Mexico and the US. FY2025 reported total income was €62.4bn and attributable profit €14.1bn, with RoTE of 16.3% and an efficiency ratio of 41.2%. Q3 2026 was the first quarter to include both TSB and Webster (closed Aug 20, 2026): 9M underlying profit was a record €11.2bn (+14% in constant euros), efficiency 42.6% and CET1 12.7% after Webster.",
    file: "companies/banco-santander.html"
  },
  {
    slug: "ubs-group",
    name: "UBS Group AG",
    ticker: "SIX Swiss Exchange: UBSG",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["G-SIB", "Wealth Management", "Switzerland"],
    dateFeatured: "2026-10-25",
    price: "CHF 38.58",
    score: "6 / 14",
    martinero: 48,
    momentum: { status: "decelerating", recent: 3.2, prior: 19.4 },
    quarterYoY: { period: "Q3 2026", growth: 4.6 },
    blurb: "The world's largest private bank (USD 7.3tn of invested assets) and Switzerland's only global universal bank since absorbing Credit Suisse, with CET1 at 14.7% after Q3 2026 and a rising capital return. Q3 2026 net profit rose 8% to $2.69B on revenue of $13.35B, but revenue and net profit CAGRs (~9.1% and ~1.0%) miss the 15% bar, FY25 ROE sits below the cost of equity, and the stock trades above its own history while the Swiss capital debate stays unresolved.",
    file: "companies/ubs-group.html"
  },
  {
    slug: "ing-groep",
    name: "ING Groep N.V.",
    ticker: "Euronext Amsterdam: INGA",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["G-SIB", "Netherlands", "Retail Banking"],
    dateFeatured: "2026-10-25",
    price: "€26.84",
    score: "8 / 14",
    martinero: 58,
    momentum: { status: "accelerating", recent: 1.9, prior: 0.2 },
    quarterYoY: { period: "Q3 2026", growth: 5.6 },
    blurb: "One of Europe's largest retail and wholesale banks, with a 16.3% ROTE in Q3 2026 (FY25: 13.6%), a 13.3% CET1 ratio and capital returns of about 107% of FY25 profit that have cut the share count ~23% since FY21. Q3 net result was €1.85bn (+3.5% YoY, below consensus) on income up 5.6%, and ING announced a further €1.9bn distribution. Income and net result CAGRs of ~5.6% and ~7.3% miss the 15% growth bar, and the stock still trades above its own FY21-FY25 P/E and P/B averages.",
    file: "companies/ing-groep.html"
  },
  {
    slug: "nordea",
    name: "Nordea Bank Abp",
    ticker: "Nasdaq Helsinki: NDA FI",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["G-SIB", "Nordics", "Dividend", "Capital return"],
    dateFeatured: "2026-10-25",
    price: "€15.27",
    score: "8 / 14",
    martinero: 57,
    momentum: { status: "decelerating", recent: -2.8, prior: 2.9 },
    quarterYoY: { period: "Q3 2026", growth: 2.0 },
    blurb: "The largest Nordic financial group, with a 17.8% ROTE, a 15.7% CET1 ratio about 1.9pp above its requirement and roughly 84% of FY25 profit returned via dividends and buybacks. Operating income and net profit CAGRs of ~5-6% miss the 15% bar, income is flat to lower as policy rates fall, and the stock trades above its own FY21-FY25 P/E and P/B averages.",
    file: "companies/nordea.html"
  },
  {
    slug: "danske-bank",
    name: "Danske Bank",
    ticker: "Nasdaq Copenhagen: DANSKE",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Banks - Nordic universal bank",
    tags: ["Banks", "Nordics", "Denmark", "Dividend", "Capital return"],
    dateFeatured: "2026-10-25",
    price: "DKK 344.50",
    score: "11 / 14",
    martinero: 65,
    momentum: { status: "decelerating", recent: -0.7, prior: 9.2 },
    quarterYoY: { period: "Q3 2026", growth: 9.0 },
    blurb: "Denmark's largest bank, with operations across the Nordics and Northern Ireland. FY2025 income was DKK 56.5bn and net profit DKK 23.0bn, with ROE of 13.3%, a cost/income ratio of 45.5% and CET1 of 17.3%. Revenue growth is weak (about 4.5% CAGR) and the shares trade well above their own five-year P/E and P/B history.",
    file: "companies/danske-bank.html"
  },
  {
    slug: "dnb-bank",
    name: "DNB Bank",
    ticker: "Oslo: DNB",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Banks - Nordic universal bank",
    tags: ["Banks", "Nordics", "Norway", "Dividend", "State-anchored"],
    dateFeatured: "2026-10-25",
    price: "NOK 317.60",
    score: "9 / 14",
    martinero: 67,
    momentum: { status: "decelerating", recent: 3.0, prior: 7.9 },
    quarterYoY: { period: "Q3 2026", growth: -3.1 },
    blurb: "Norway's largest financial group, with the Norwegian state owning about 34%. FY2025 income was NOK 87.9bn and net income NOK 41.9bn, with ROE of 15.9%, cost/income of 38.0% and CET1 of 17.9%. Total payout is about 86% of earnings, but profit has fallen two years running and the stock trades above its own history.",
    file: "companies/dnb-bank.html"
  },
  {
    slug: "goldman-sachs",
    name: "The Goldman Sachs Group, Inc.",
    ticker: "NYSE: GS",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Investment Banking & Brokerage",
    tags: ["Investment Banking", "Capital Markets", "Trading", "Wealth Management", "U.S. Large Cap"],
    dateFeatured: "2026-10-25",
    price: "$875.68",
    score: "8 / 14",
    martinero: 44,
    momentum: { status: "decelerating", recent: 8.9, prior: 15.7 },
    quarterYoY: { period: "Q3 2026", growth: 23.0 },
    blurb: "Goldman Sachs is a leading global investment bank, earning most of its $58.3bn FY25 net revenue from advisory, underwriting and trading, with the rest from asset and wealth management. Net revenue was roughly flat from FY21 to FY25 (-0.4% CAGR), but Q3 2026 revenue rose 23% YoY and the 9M'26 ROE is 20.7%. The shares trade at about 2.35x tangible book against a five-year average near 1.68x.",
    file: "companies/goldman-sachs.html"
  },
  {
    slug: "bank-of-america",
    name: "Bank of America Corporation",
    ticker: "NYSE: BAC",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["Banking", "Consumer Banking", "Wealth Management", "U.S. Large Cap"],
    dateFeatured: "2026-10-25",
    price: "$50.56",
    score: "7 / 14",
    martinero: 50,
    momentum: { status: "accelerating", recent: 6.8, prior: 3.0 },
    quarterYoY: { period: "Q3 2026", growth: 3.2 },
    blurb: "Bank of America is the second-largest U.S. bank by assets (about $3.4tn) and a leader in consumer deposits and wealth management. FY25 net revenue was $113.1bn (+6.8%) and net income to common $29.1bn, and the efficiency ratio improved from 67.0% to 61.7% over FY21-FY25. Q3 2026 revenue rose 3.2% YoY, with earnings reduced by a roughly $1.2bn regulatory settlement charge.",
    file: "companies/bank-of-america.html"
  },
  {
    slug: "wells-fargo",
    name: "Wells Fargo & Company",
    ticker: "NYSE: WFC",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["Banking", "Consumer Banking", "U.S. Large Cap", "Asset Cap"],
    dateFeatured: "2026-10-25",
    price: "$82.39",
    score: "6 / 14",
    martinero: 45,
    momentum: { status: "accelerating", recent: 1.7, prior: -0.4 },
    quarterYoY: { period: "Q3 2026", growth: 2.0 },
    blurb: "Wells Fargo is a top-four U.S. bank (about $2.15tn of assets at FY25) whose growth was limited for years by the Federal Reserve's asset cap, imposed in February 2018 and lifted in June 2025. Revenue grew 1.4% a year over FY21-FY25 while shares fell about 20% through buybacks, and Q3 2026 revenue rose 2.0% YoY with EPS up 13%. The shares trade at about 1.85x tangible book against a five-year average near 1.50x.",
    file: "companies/wells-fargo.html"
  },
  {
    slug: "citigroup",
    name: "Citigroup Inc.",
    ticker: "NYSE: C",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["Restructuring", "G-SIB", "U.S. Large Cap"],
    dateFeatured: "2026-10-25",
    price: "$120.62",
    score: "3 / 14",
    martinero: 35,
    momentum: { status: "accelerating", recent: 5.6, prior: 2.9 },
    quarterYoY: { period: "Q3 2026", growth: 7.9 },
    blurb: "The third-largest U.S. bank by assets (~$2.9tn) and the most global of the big American lenders, mid-restructuring (Asia consumer exit, Banamex stake sale). The efficiency ratio has improved from 71.8% (FY23) to 64.7% (FY25) and RoTCE reached 11.5% in Q3 2026, but FY25 RoTCE was only 7.7%, revenue growth is ~4.4%/yr, and the stock now trades well above its own 5-year P/E and P/TBV history.",
    file: "companies/citigroup.html"
  },
  {
    slug: "icbc",
    name: "Industrial and Commercial Bank of China (ICBC)",
    ticker: "HKEX: 1398",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["State-owned", "G-SIB", "China"],
    dateFeatured: "2026-10-25",
    price: "HK$8.01",
    score: "5 / 14",
    martinero: 40,
    momentum: { status: "accelerating", recent: 1.9, prior: -2.5 },
    quarterYoY: { period: "Q3 2026", growth: 9.5 },
    blurb: "The world's largest bank by total assets (RMB 57.8tn at September 2026) and China's most profitable, ~66% owned by the state (Central Huijin plus Ministry of Finance). Q3 2026 operating income rose 9.5% and net profit 10.0%, and capital is very strong (CET1 13.1% before a RMB 100bn share placement completed in December 2026). FY2025 operating income is still below FY21, ROE has slid from 12.2% to 9.5%, and the H-share has re-rated from ~2.7x to ~6.5x earnings.",
    file: "companies/icbc.html"
  },
  {
    slug: "china-construction-bank",
    name: "China Construction Bank (CCB)",
    ticker: "HKEX: 0939",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Diversified Banks",
    tags: ["State-owned", "G-SIB", "China"],
    dateFeatured: "2026-10-25",
    price: "HK$9.92",
    score: "6 / 14",
    martinero: 39,
    momentum: { status: "accelerating", recent: 1.7, prior: -2.3 },
    quarterYoY: { period: "Q3 2026", growth: 13.1 },
    blurb: "China's #3 bank by assets (RMB 45.6tn) and #2 by profit, majority state-owned (Central Huijin ~54.6%). Capital is very strong (CET1 14.2%), ROE is still above a ~9.5% cost-of-equity assumption and H1 2026 income rebounded 10.5%, but operating income is below FY21, ROE has slid from 12.6% to 10.0%, and the H-share has re-rated from ~2.6x to ~6.6x earnings.",
    file: "companies/china-construction-bank.html"
  },
  {
    slug: "atlas-copco",
    name: "Atlas Copco",
    ticker: "Nasdaq Stockholm: ATCO A",
    sector: "Industrials",
    industry: "Machinery",
    subIndustry: "Industrial Machinery (Compressors, Vacuum & Tools)",
    tags: ["Compressors","Vacuum technology","Industrial tools","Sweden","Wallenberg","Currency theme","Semiconductor equipment","Aftermarket service"],
    dateFeatured: "2026-10-22",
    price: "SEK 192.85",
    score: "8 / 14",
    martinero: 69,
    momentum: { status: "decelerating", recent: -4.8, prior: 2.4 },
    quarterYoY: { period: "Q3 2026", growth: 15.1 },
    blurb: "Swedish industrial group and the world's largest compressor maker, with Vacuum, Industrial Technique (tools and assembly) and Power Technique business areas; service is 38% of revenue and nearly all sales are outside Sweden. FY2025 revenue was SEK 168.3bn (-4.8%, mostly a strong-krona effect) with a 20.3% EBIT margin, and Q2 2026 brought record orders of SEK 51.0bn (+27%). Investor AB (Wallenberg sphere) holds 22.4% of the votes and 17.1% of the capital.",
    file: "companies/atlas-copco.html"
  },

  {
    slug: "dbs-group",
    name: "DBS Group Holdings",
    ticker: "SGX: D05",
    sector: "Diversified Banking & Financial Services",
    industry: "Financials",
    subIndustry: "Banks - Asian universal bank",
    tags: ["Banks", "Singapore", "Asia", "Wealth"],
    dateFeatured: "2026-10-26",
    price: "S$74.21",
    score: "9 / 14",
    martinero: 70,
    momentum: { status: "decelerating", recent: 2.7, prior: 10.5 },
    quarterYoY: { period: "Q3 2026", growth: -1.0 },
    blurb: "Southeast Asia's largest bank, with S$897bn of assets and Temasek as anchor shareholder. FY2025 total income was S$22.9bn and net profit S$10.9bn, with ROTE of 17.8%, cost/income of 40.4% and CET1 of 17.0%. Profit and income growth have slowed sharply, and the shares trade at about 19x earnings and 3.0x book, well above their five-year averages.",
    file: "companies/dbs-group.html"
  },

  {
    slug: "exxon-mobil",
    name: "Exxon Mobil",
    ticker: "NYSE: XOM",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Dividend Growth", "Cyclical", "Energy Majors"],
    dateFeatured: "2026-10-27",
    price: "$187.25",
    score: "4 / 14",
    martinero: 36,
    momentum: { status: "decelerating", recent: -4.5, prior: 1.4 },
    quarterYoY: { period: "Q3 2026", growth: 32.6 },
    blurb: "Exxon Mobil is the largest Western oil major, with low leverage (net debt about 0.5x EBITDA), a 45-year record of dividend increases and roughly $20B a year of buybacks. FY2025 operating income of $35.4B is less than half the FY2022 peak, and free cash flow has fallen about 10% a year since FY2021 as capex more than doubled. Q2 2026 revenue rose 44% year on year on the oil-price spike, and Q3 results are due Oct 30.",
    file: "companies/exxon-mobil.html"
  },
  {
    slug: "chevron",
    name: "Chevron",
    ticker: "NYSE: CVX",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Energy", "Dividend", "Hess", "Cyclical"],
    dateFeatured: "2026-10-27",
    price: "$235.52",
    score: "6 / 14",
    martinero: 40,
    momentum: { status: "decelerating", recent: -5.6, prior: 0.4 },
    quarterYoY: { period: "Q3 2026", growth: 34.8 },
    blurb: "Chevron is the second-largest US integrated oil major, with upstream and downstream operations and the Hess assets (including Guyana) added in July 2025. Net debt is low at 0.56x EBITDA and FCF conversion is strong, but five-year revenue, EBIT and FCF growth are weak and capex has doubled. The stock sits near its 52-week high with Brent near $114, so TTM figures are cycle-flattered; Q3 2026 reports Oct 30.",
    file: "companies/chevron.html"
  },
  {
    slug: "totalenergies",
    name: "TotalEnergies",
    ticker: "Euronext Paris: TTE",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Energy", "LNG", "Dividend", "Cyclical", "Europe"],
    dateFeatured: "2026-10-27",
    price: "€78.36",
    score: "3 / 14",
    martinero: 31,
    momentum: { status: "accelerating", recent: -6.8, prior: -10.7 },
    quarterYoY: { period: "Q3 2026", growth: 40.5 },
    blurb: "French integrated energy major with a large LNG business, refining and marketing, and a growing integrated-power segment. FY2021-25 revenue, EBIT and FCF are flat to falling after the 2022 price spike, but leverage is modest and the share count is down about 15%. Q3 2026 revenue rose 40.5% year on year, with reported net income of $8.26B ($9.10B adjusted) and Brent above $100, so current earnings sit at a cycle high. The company kept its €0.90 interim dividend and announced $2.5B of buybacks for each of Q4 2026 and Q1 2027.",
    file: "companies/totalenergies.html"
  },
  {
    slug: "bp",
    name: "BP plc",
    ticker: "LSE: BP.",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Energy", "UK", "Dividend", "Turnaround", "Cyclical"],
    dateFeatured: "2026-10-27",
    price: "549.8p",
    score: "3 / 14",
    martinero: 34,
    momentum: { status: "accelerating", recent: 0.1, prior: -10.1 },
    quarterYoY: { period: "Q3 2026", growth: 41.3 },
    blurb: "BP is a UK integrated oil and gas major in the middle of a strategy reset: it pivoted back to oil and gas, is selling assets (Castrol sale reportedly completed 2 Nov), and has kept the buyback suspended since Feb 2026 while holding the dividend at 8.66 cents a share. Q3 2026 revenue was $68.4B (+41.3% YoY); underlying RC profit was $8.5B on much stronger refining margins, but $4.0B of post-tax impairments held reported profit to $4.7B, and net debt fell $8.4B to $13.9B. Margins on the reported basis are thin and growth is low, but leverage is moderate and the share count is down about 24% in five years.",
    file: "companies/bp.html"
  },
  {
    slug: "equinor",
    name: "Equinor ASA",
    ticker: "Oslo: EQNR",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Europe", "State-Owned", "Natural Gas", "Dividend"],
    dateFeatured: "2026-10-27",
    price: "NOK 383.70",
    score: "5 / 14",
    martinero: 37,
    momentum: { status: "accelerating", recent: 3.2, prior: -4.1 },
    quarterYoY: { period: "Q3 2026", growth: 26.6 },
    blurb: "Norway's state-controlled energy major (state owns about 67%) and Europe's largest pipeline gas supplier. Q3 2026 adjusted operating income was $12.35B (about double a year earlier) on higher oil and gas prices, with a $0.39 dividend and a fourth buyback tranche of up to $1.125B. FY2025 EBIT and free cash flow are still well below the FY2022 peak with capex higher, but net debt has fallen to about $5.7B and the P/E is back near its five-year average on spike-level earnings.",
    file: "companies/equinor.html"
  },
  {
    slug: "eni",
    name: "Eni S.p.A.",
    ticker: "Borsa Italiana: ENI",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "Energy", "Dividend payer", "State-owned stake", "Cyclical"],
    dateFeatured: "2026-10-27",
    price: "€26.46",
    score: "5 / 14",
    martinero: 33,
    momentum: { status: "decelerating", recent: -8.3, prior: -3.8 },
    quarterYoY: { period: "Q3 2026", growth: 26.7 },
    blurb: "Eni is Italy's integrated energy group, with upstream oil and gas of about 1.8M boe/d, a global gas and LNG portfolio, refining and chemicals, and the Enilive and Plenitude retail businesses. The Italian state holds about 32% (CDP and MEF). Reported FY2021-25 earnings fell sharply from the FY2022 peak, while Q3 2026 revenue rose 26.7% on high oil prices and refining margins, alongside an extraordinary dividend and a larger buyback.",
    file: "companies/eni.html"
  },
  {
    slug: "conocophillips",
    name: "ConocoPhillips",
    ticker: "NYSE: COP",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Oil & Gas Exploration & Production",
    tags: ["Oil & Gas", "E&P", "Pure-play", "Cyclical", "Dividend"],
    dateFeatured: "2026-10-27",
    price: "$135.02",
    score: "5 / 14",
    martinero: 41,
    momentum: { status: "accelerating", recent: 6.8, prior: -2.4 },
    quarterYoY: { period: "Q3 2026", growth: 29.3 },
    blurb: "ConocoPhillips is the largest independent, pure-play oil and gas producer, with no refining since the 2012 Phillips 66 spin-off. In Q3 2026 revenue rose 29.3% YoY to $19.9B on higher prices. Adjusted earnings were $3.92B ($3.27 per share), it returned $3.4B to shareholders, and it raised the quarterly dividend 11% to $0.93.",
    file: "companies/conocophillips.html"
  },
  {
    slug: "shell",
    name: "Shell plc",
    ticker: "Euronext Amsterdam: SHELL",
    sector: "Energy",
    industry: "Energy",
    subIndustry: "Integrated Oil & Gas",
    tags: ["Oil & Gas", "LNG", "Dividend", "Buybacks", "Cyclical", "Netherlands", "AEX"],
    dateFeatured: "2026-10-28",
    price: "€47.13",
    score: "5 / 14",
    martinero: 43,
    momentum: { status: "accelerating", recent: -6.1, prior: -10.2 },
    quarterYoY: { period: "Q3 2026", growth: 36.2 },
    blurb: "Shell is a European integrated oil and gas major and the largest LNG portfolio among the Western majors; its HQ moved to London in 2022 and the shares still trade on Euronext Amsterdam. Q3 2026 revenue was $92.8B (+36.2% YoY) and net income $12.1B, on the high oil-price cycle (Brent about $114). Net debt fell to $39.7B and Shell announced a new $5.0B buyback. Long-run growth is flat, and the scorecard shows 5 of 14 criteria met, helped by earnings at a cycle high.",
    file: "companies/shell.html"
  },

  {
    slug: "fortinet",
    name: "Fortinet",
    ticker: "Nasdaq: FTNT",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Cybersecurity",
    tags: ["Cybersecurity","Network Security","Firewalls","Net Cash","Founder-led"],
    dateFeatured: "2026-10-30",
    price: "$139.10",
    score: "13 / 14",
    martinero: 85,
    momentum: { status: "steady", recent: 14.2, prior: 12.3 },
    quarterYoY: { period: "Q3 2026", growth: 20.5 },
    blurb: "Fortinet sells FortiGate firewalls built on its own ASICs plus security subscriptions and support. FY2025 revenue was $6.80B (+14.2%) with a 30.5% GAAP operating margin, and the company holds $4.3B of net cash. Q3 2026 revenue grew 20.5% and billings 29%, but GAAP gross margin slipped to 79.0% and the shares fell 20.1% on Oct 29.",
    file: "companies/fortinet.html"
  },

  {
    slug: "kla",
    name: "KLA Corporation",
    ticker: "Nasdaq: KLAC",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Semiconductor process control equipment",
    tags: ["Semiconductor equipment", "AI infrastructure", "Process control", "High margin"],
    dateFeatured: "2026-11-01",
    price: "$157.91",
    score: "8 / 14",
    martinero: 71,
    momentum: { status: "decelerating", recent: 11.7, prior: 23.9 },
    quarterYoY: { period: "Q1 FY2027 (Sep 2026)", growth: 28.9 },
    blurb: "KLA is the leading maker of semiconductor inspection and metrology tools, with 61% gross margins, 42% GAAP operating margin and net debt of only 0.2x EBITDA. September-quarter revenue rose 28.9% to $4.14B and the company guides $4.7B for December. The shares fell about 49% from their June peak in an October chip-equipment sell-off.",
    file: "companies/kla.html"
  },

  {
    slug: "cadence-design-systems",
    name: "Cadence Design Systems",
    ticker: "Nasdaq: CDNS",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Electronic design automation (EDA) software",
    tags: ["EDA software", "AI chip design", "Recurring revenue", "Duopoly-like industry"],
    dateFeatured: "2026-11-01",
    price: "$327.89",
    score: "11 / 14",
    martinero: 71,
    momentum: { status: "steady", recent: 14.1, prior: 13.5 },
    quarterYoY: { period: "Q3 2026", growth: 22.0 },
    blurb: "Cadence is one of the two leading suppliers of chip and system design software, with a record $8.2B backlog and revenue growth that has accelerated to 22% in Q3 2026. GAAP operating margin is about 28% (non-GAAP 44%), free cash flow is above EBIT and net debt is modest at about 0.55x. The shares trade at 65x trailing GAAP earnings, below their own five-year year-end average.",
    file: "companies/cadence-design-systems.html"
  },

  {
    slug: "analog-devices",
    name: "Analog Devices",
    ticker: "Nasdaq: ADI",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Analog & Mixed-Signal Semiconductors",
    tags: ["Semiconductors", "Analog", "Industrial", "Automotive", "Dividend growth"],
    dateFeatured: "2026-11-01",
    price: "$369.19",
    score: "9 / 14",
    martinero: 59,
    momentum: { status: "accelerating", recent: 37.7, prior: 16.9 },
    quarterYoY: { period: "Q4 FY2026", growth: 42.2 },
    blurb: "Analog Devices designs and manufactures analog, mixed-signal and power chips used in industrial, automotive, communications and data-centre equipment. Q4 FY2026 revenue was $4.37B (+42.2% YoY) with a 42.7% GAAP operating margin, and FY2026 revenue reached a record $15.18B (+37.7%). The shares fell 17.4% on results day (24 Nov) and have since recovered to $369.19 (1 Dec close), about 36x trailing GAAP earnings and below their own five-year average of roughly 42x.",
    file: "companies/analog-devices.html"
  },

  {
    slug: "amphenol",
    name: "Amphenol",
    ticker: "NYSE: APH",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Electronic Connectors & Interconnect",
    tags: ["Interconnect", "AI Datacenter", "Industrial", "Acquisitive", "Electronic Components"],
    dateFeatured: "2026-11-01",
    price: "$79.30",
    score: "10 / 14",
    martinero: 75,
    momentum: { status: "accelerating", recent: 51.7, prior: 21.3 },
    quarterYoY: { period: "Q3 2026", growth: 65.1 },
    blurb: "Amphenol makes connectors, cables, sensors and interconnect systems for data centres, industrial, defence and automotive markets. Q3 2026 revenue was a record $10.23B (+65.1% YoY, partly acquired) with a 29.7% GAAP operating margin and ROIC of about 20% against an estimated WACC near 10%. Net debt rose to $12.6B (~1.2x EBITDA) after 2026 acquisitions, and the trailing GAAP P/E is ~34x.",
    file: "companies/amphenol.html"
  },

  {
    slug: "monolithic-power-systems",
    name: "Monolithic Power Systems",
    ticker: "Nasdaq: MPWR",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Power Management Semiconductors",
    tags: ["Semiconductors", "Power Management", "AI Infrastructure", "Fabless", "Net Cash"],
    dateFeatured: "2026-11-01",
    price: "$1,211.63",
    score: "8 / 14",
    martinero: 73,
    momentum: { status: "accelerating", recent: 26.4, prior: 21.2 },
    quarterYoY: { period: "Q3 2026", growth: 63.1 },
    blurb: "Monolithic Power Systems is a fabless maker of power-management chips for AI/data-center servers, automotive, communications and industrial markets. Revenue compounded 23% a year over FY2021-25 and rose 63% YoY in Q3 2026 to a record $1.2B. It holds net cash, with ROIC far above WACC. The shares trade at about 66x trailing GAAP earnings, roughly 29% below their 52-week high.",
    file: "companies/monolithic-power-systems.html"
  },

  {
    slug: "idexx-laboratories",
    name: "IDEXX Laboratories",
    ticker: "Nasdaq: IDXX",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Veterinary Diagnostics",
    tags: ["Healthcare", "Diagnostics", "Veterinary", "Recurring Revenue", "Buybacks"],
    dateFeatured: "2026-11-01",
    price: "$730.10",
    score: "9 / 14",
    martinero: 69,
    momentum: { status: "accelerating", recent: 10.4, prior: 6.5 },
    quarterYoY: { period: "Q3 2026", growth: 9.9 },
    blurb: "IDEXX is the global leader in companion-animal diagnostics, selling in-clinic analyzers and recurring consumables plus reference-lab services. Q3 2026 revenue rose 9.9% to $1.21B with a 33.1% operating margin and GAAP EPS up 18%; 2026 revenue and EPS guidance was raised on Nov 2 while the margin guide was trimmed. The shares jumped 21.9% on the results and closed at $730.10 on Dec 28, about 1% below the 52-week high and about 49x trailing earnings, roughly 0.90x their own five-year average.",
    file: "companies/idexx-laboratories.html"
  },

  {
    slug: "ge-aerospace",
    name: "GE Aerospace",
    ticker: "NYSE: GE",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aerospace Engines & Aftermarket",
    tags: ["Aerospace", "Jet Engines", "Aftermarket Services", "Defense", "Post-Spin-Off"],
    dateFeatured: "2026-11-01",
    price: "$301.80",
    score: "10 / 14",
    martinero: 76,
    momentum: { status: "accelerating", recent: 18.5, prior: 9.5 },
    quarterYoY: { period: "Q3 2026", growth: 15.9 },
    blurb: "GE Aerospace designs, builds and services commercial and military jet engines, with its 50/50 CFM joint venture with Safran and a services-heavy installed base of about 50,000 commercial engines. Restated continuing-operations revenue reached $45.9B in FY2025 (+18.5%) at a 20.7% operating margin, and Q3 2026 orders rose 49% with guidance raised again. The stock trades about 22% below its 52-week high at roughly 35x trailing earnings.",
    file: "companies/ge-aerospace.html"
  },

  {
    slug: "heico",
    name: "HEICO Corporation",
    ticker: "NYSE: HEI",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aerospace & Defense Components",
    tags: ["Aerospace", "Defense", "Aftermarket Parts", "Acquisitive Compounder", "Founder-Family Led"],
    dateFeatured: "2026-11-01",
    price: "$348.14",
    score: "12 / 14",
    martinero: 78,
    momentum: { status: "accelerating", recent: 21.0, prior: 16.3 },
    quarterYoY: { period: "Q4 FY2026", growth: 20.7 },
    blurb: "HEICO makes FAA-approved PMA replacement aircraft parts and niche defense, space and electronics products, and is led by the Mendelson family. FY2026 revenue grew 21.0% to $5.43B at a 24.7% operating margin, with record Q4 sales of $1.46B (+21%) and full-year EPS up 32% to $6.45. The stock trades at about 54x trailing GAAP earnings, below its own five-year average of about 60x but still a very high multiple.",
    file: "companies/heico.html"
  },

  {
    slug: "rolls-royce",
    name: "Rolls-Royce Holdings plc",
    ticker: "LSE: RR.",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aero Engines & Power Systems",
    tags: ["Aerospace & Defense", "Aero Engines", "Data Centre Power", "Nuclear SMR", "Turnaround"],
    dateFeatured: "2026-11-01",
    price: "1,239.4p",
    score: "11 / 14",
    martinero: 76,
    momentum: { status: "decelerating", recent: 12.4, prior: 15.8 },
    quarterYoY: { period: "H1 2026 (half-year)", growth: 24.5 },
    blurb: "Rolls-Royce is a UK maker of large civil aero engines, defence propulsion and mtu power systems, with an SMR nuclear programme in development. Underlying operating profit rose from \u00a3414m in FY2021 to \u00a33.46bn in FY2025, margin reached 17.3% (22.5% in H1 2026), and the group has \u00a32.1bn of net cash. FY2026 guidance was raised in July; the trailing P/E (about 34x) is above its own noisy five-year average.",
    file: "companies/rolls-royce.html"
  },

  {
    slug: "transdigm",
    name: "TransDigm Group",
    ticker: "NYSE: TDG",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aerospace Components & Aftermarket",
    tags: ["Aerospace & Defense", "Aftermarket", "Proprietary Parts", "High Leverage", "Negative Equity"],
    dateFeatured: "2026-11-01",
    price: "$1,150.73",
    score: "10 / 14",
    martinero: 68,
    momentum: { status: "accelerating", recent: 19.6, prior: 11.2 },
    quarterYoY: { period: "Q4 FY2026 (Sep 2026)", growth: 22.6 },
    blurb: "TransDigm makes proprietary, mostly sole-source aircraft components and sells them to commercial OEMs, the commercial aftermarket and defense. FY2026 revenue was $10.56bn (+19.6%, 11% organic) at a 46.5% GAAP operating margin, and Q4 revenue grew 22.6%; FY2027 guidance is $11.95-12.15bn of sales (+14% at the midpoint). It runs about 5.9x net debt/EBITDA and a $10.0bn stockholders' deficit, funded by debt-financed special dividends and buybacks, with a record $2.8bn of buybacks in FY2026.",
    file: "companies/transdigm.html"
  },

  {
    slug: "eaton",
    name: "Eaton Corporation plc",
    ticker: "NYSE: ETN",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Electrical Equipment & Power Management",
    tags: ["Electrical equipment", "Data-center power", "Aerospace", "Dividend growth", "AI infrastructure"],
    dateFeatured: "2026-11-01",
    price: "$369.97",
    score: "6 / 14",
    martinero: 56,
    momentum: { status: "accelerating", recent: 10.3, prior: 7.3 },
    quarterYoY: { period: "Q3 2026", growth: 28.0 },
    blurb: "Eaton is an Irish-domiciled power-management group whose electrical business (switchgear, UPS, power distribution for data centres and utilities) is about 73% of revenue, with Aerospace and Mobility making up the rest. GAAP operating income grew about 21% a year over FY2021-25. Q3 2026 sales rose 28% to a record $8.9B (19% organic), backlogs are at records and FY2026 organic guidance was raised to 13-15%. Roughly $11B of 2026 acquisitions, mainly Boyd Thermal, leave net debt at about 2.8x estimated EBITDA, and the last verified close ($369.97, Oct 30) was about 23% below the 52-week high.",
    file: "companies/eaton.html"
  },

  {
    slug: "vertiv",
    name: "Vertiv Holdings",
    ticker: "NYSE: VRT",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Data Center Power & Cooling Infrastructure",
    tags: ["Data-center infrastructure", "AI infrastructure", "Power & cooling", "High growth", "Net cash"],
    dateFeatured: "2026-11-01",
    price: "$232.50",
    score: "11 / 14",
    martinero: 83,
    momentum: { status: "accelerating", recent: 27.7, prior: 16.7 },
    quarterYoY: { period: "Q3 2026", growth: 61.2 },
    blurb: "Vertiv supplies power and thermal-management equipment and services for data centres and communications sites. Revenue doubled from $5.0B (FY2021) to $10.2B (FY2025), and Q3 2026 sales rose 61% with organic orders more than doubling and FY2026 guidance raised. Gross margin has risen 7.9 points since FY2022 and the balance sheet moved from net debt to net cash. The stock is high-beta (2.05) and tied to AI data-centre spending.",
    file: "companies/vertiv.html"
  },

  {
    slug: "parker-hannifin",
    name: "Parker-Hannifin",
    ticker: "NYSE: PH",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Motion & control technologies (hydraulics, filtration, aerospace systems)",
    tags: ["Industrials", "Aerospace & Defense", "Dividend growth", "Acquisitive", "Quality compounder"],
    dateFeatured: "2026-11-01",
    price: "$899.82",
    score: "9 / 14",
    martinero: 61,
    momentum: { status: "accelerating", recent: 8.3, prior: -0.4 },
    quarterYoY: { period: "Q1 FY2027 (Sep 2026)", growth: 17.9 },
    blurb: "Parker-Hannifin is a global maker of motion and control technologies, with Diversified Industrial and Aerospace Systems segments. FY2026 (June year-end) brought record sales of $21.5B (+8.3%, organic +6.6%), a 22% EBIT margin, 83% FCF conversion and a record $12.8B backlog. The ~$9B Filtration Group deal closed on Aug 13, 2026; the shares trade at ~31.6x trailing GAAP earnings against a five-year average of ~26x.",
    file: "companies/parker-hannifin.html"
  },

  {
    slug: "copart",
    name: "Copart",
    ticker: "Nasdaq: CPRT",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Online vehicle auctions (salvage and used vehicles)",
    tags: ["Industrials", "Marketplaces", "Net cash", "Duopoly", "De-rated"],
    dateFeatured: "2026-11-01",
    price: "$34.09",
    score: "9 / 14",
    martinero: 70,
    momentum: { status: "decelerating", recent: 0.4, prior: 9.7 },
    quarterYoY: { period: "Q1 FY2027 (Oct 2026)", growth: 4.8 },
    blurb: "Copart runs online auctions for salvage and used vehicles and is one of the two dominant U.S. platforms alongside IAA. Q1 FY2027 revenue rose 4.8% to $1.21B (about 2% without ACV Auctions, bought in October 2026 for ~$1.85B), but operating income fell 15% and the 30.1% margin was the lowest in eight quarters. Net cash halved to $2.1B after the deal and buybacks, and the shares trade at ~23x trailing earnings against a five-year average of ~29x.",
    file: "companies/copart.html"
  },

  {
    slug: "3m",
    name: "3M Company",
    ticker: "NYSE: MMM",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Diversified Industrials & Materials Science",
    tags: ["Industrials","Conglomerate","Materials Science","PFAS Litigation","Spin-off","Dividend"],
    dateFeatured: "2026-11-02",
    price: "$174.34",
    score: "6 / 14",
    martinero: 42,
    momentum: { status: "steady", recent: 1.5, prior: -0.1 },
    quarterYoY: { period: "Q3 2026", growth: 1.0 },
    blurb: "3M is a materials-science conglomerate (Safety & Industrial, Transportation & Electronics, Consumer) with about $25B of revenue after spinning off Solventum in April 2024. Q3 2026 brought a beat-and-raise (adjusted EPS $2.50, 2026 guide $9.10-9.15) and an expanded optical-connectivity deal with Amazon; GAAP history is distorted by PFAS and earplug charges, divestitures and the Solventum stake.",
    file: "companies/3m.html"
  },

  {
    slug: "texas-instruments",
    name: "Texas Instruments",
    ticker: "Nasdaq: TXN",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Analog Semiconductors",
    tags: ["Semiconductors","Analog","Industrial","300mm fabs","CHIPS Act","Dividend growth"],
    dateFeatured: "2026-11-05",
    price: "$311.49",
    score: "5 / 14",
    martinero: 38,
    momentum: { status: "accelerating", recent: 13.1, prior: -10.7 },
    quarterYoY: { period: "Q3 2026", growth: 27.7 },
    blurb: "Texas Instruments is the world's largest analog chip maker, with about 81% of sales from analog and the rest mostly embedded processors. It spent FY2023-25 building 300mm fabs, supported by CHIPS Act grants. During that build FCF fell to $1.3-2.6B a year, below its roughly $5B of annual dividends. Capex has now dropped and Q3 2026 revenue rose 27.7% YoY with quarterly FCF of $2.96B, but the stock trades around 40x trailing GAAP earnings.",
    file: "companies/texas-instruments.html"
  },

  {
    slug: "waste-management",
    name: "Waste Management, Inc.",
    ticker: "NYSE: WM",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Waste Collection & Disposal",
    tags: ["Waste & Environmental Services", "Landfill Pricing Power", "Stericycle / Healthcare Waste", "Renewable Natural Gas (RNG)", "Defensive Compounder"],
    dateFeatured: "2026-11-09",
    price: "$236.26",
    score: "6 / 14",
    martinero: 56,
    momentum: { status: "accelerating", recent: 14.2, prior: 8.0 },
    quarterYoY: { period: "Q3 2026", growth: 6.3 },
    blurb: "North America's largest waste company, with the biggest U.S. landfill and collection network and a Healthcare Solutions unit added through the Stericycle acquisition (closed Nov 2024). Q3 2026 revenue was $6.85B (+6.3%) with core price +5.8%, and 2026 revenue and free cash flow are guided to the high end of their ranges. Leverage is 2.9x net debt/EBITDA after the debt-funded deal, and the RNG and recycling build-out is mostly complete, so sustainability capex is falling.",
    file: "companies/waste-management.html"
  },

  {
    slug: "veeva-systems",
    name: "Veeva Systems",
    ticker: "NYSE: VEEV",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Life Sciences Software",
    tags: ["Software", "Healthcare", "Cloud", "Net Cash"],
    dateFeatured: "2026-11-10",
    price: "$277.20",
    score: "13 / 14",
    martinero: 85,
    momentum: { status: "steady", recent: 16.3, prior: 16.2 },
    quarterYoY: { period: "Q3 FY2027 (Oct 2026)", growth: 17.5 },
    blurb: "Veeva Systems sells cloud applications, data and AI agents to the global life sciences industry, led by Vault CRM and its R&D and Quality suites. Revenue was $3.20B in FY2026 (+16.3%) with a 29.6% GAAP operating margin, 146% FCF conversion, $7.6B of net cash and capex under 1% of revenue. Q3 FY2027 revenue grew 17.5% and guidance was raised again, but Q4 guidance implies growth slowing to about 14% and the stock trades at about 43x trailing GAAP earnings.",
    file: "companies/veeva-systems.html"
  },

  {
    slug: "ubiquiti",
    name: "Ubiquiti Inc.",
    ticker: "NYSE: UI",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Networking Equipment",
    tags: ["Networking", "Hardware", "Controlled Company", "Low Float"],
    dateFeatured: "2026-11-10",
    price: "$685.68",
    score: "10 / 14",
    martinero: 77,
    momentum: { status: "decelerating", recent: 27.2, prior: 33.5 },
    quarterYoY: { period: "Q1 FY2027 (Sep 2026)", growth: 39.9 },
    blurb: "Ubiquiti designs UniFi Wi-Fi, switching and camera products and airMAX wireless gear, sold mainly through distributors and online stores. FY2026 revenue was $3.27B (+27.2%) at a 36.2% operating margin, and Q1 FY2027 was its first $1B quarter (+39.9% YoY). Founder Robert Pera owns about 93% of the shares, leaving a free float of only about 7% (about 4.2M shares), which makes trading thin and the price volatile.",
    file: "companies/ubiquiti.html"
  },

  {
    slug: "interactive-brokers",
    name: "Interactive Brokers Group",
    ticker: "Nasdaq: IBKR",
    sector: "Financials",
    industry: "Financials",
    subIndustry: "Electronic Brokerage",
    tags: ["Brokerage", "Financials", "Founder-controlled", "Net interest income", "Split 4:1 (2025)"],
    dateFeatured: "2026-11-10",
    price: "$77.57",
    score: "9 / 14",
    martinero: 74,
    momentum: { status: "steady", recent: 19.7, prior: 19.5 },
    quarterYoY: { period: "Q3 2026", growth: 15.7 },
    blurb: "Interactive Brokers is a highly automated global electronic broker with 5.58M customer accounts and $965B of customer equity. Net revenues compounded about 23% a year over FY21-FY25 at a pre-tax margin near 77%, and net interest income is about 57-60% of revenue. Founder Thomas Peterffy controls IBG Holdings, which owns 73.4% of the operating company, so the public shares carry only a 26.6% economic stake.",
    file: "companies/interactive-brokers.html"
  },

  {
    slug: "robinhood",
    name: "Robinhood Markets",
    ticker: "Nasdaq: HOOD",
    sector: "Financials",
    industry: "Financials",
    subIndustry: "Retail Brokerage & Crypto",
    tags: ["Brokerage", "Crypto", "Prediction markets", "Short profit record", "Dual-class"],
    dateFeatured: "2026-11-10",
    price: "$83.32",
    score: "9 / 14",
    martinero: 73,
    momentum: { status: "decelerating", recent: 51.6, prior: 58.2 },
    quarterYoY: { period: "Q3 2026", growth: 11.8 },
    blurb: "Robinhood runs a mobile retail brokerage with 28.7M funded customers and $396B of platform assets. Revenue grew about 25% a year over FY21-FY25 and operating margin reached 46.8%, but the business has been profitable only since FY24. In Q3 2026 revenue was $1.42B (+12%), transaction-based lines were 61% of it and net interest 29%, and net income fell 16% as costs outgrew revenue.",
    file: "companies/robinhood.html"
  },

  {
    slug: "axon-enterprise",
    name: "Axon Enterprise",
    ticker: "Nasdaq: AXON",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Public safety technology (TASER, body cameras, cloud software)",
    tags: ["TASER", "Body cameras", "Axon Cloud", "Skydio", "GAAP vs adjusted"],
    dateFeatured: "2026-11-10",
    price: "$303.18",
    score: "6 / 14",
    martinero: 50,
    momentum: { status: "steady", recent: 33.5, prior: 33.4 },
    quarterYoY: { period: "Q3 2026", growth: 27.9 },
    blurb: "Axon sells TASER devices, body cameras, drones and counter-drone systems, and an Axon Cloud software layer with $1.75B of annual recurring revenue (+40%). Q3 2026 revenue of $909M (+28%) missed estimates and full-year growth guidance was cut to about 30% on roughly $130M of delayed federal Dedrone deployments. GAAP operating margin is near zero (adjusted EBITDA is about 26%), net debt is about $1.2B, and Axon is investing $1.2B more in Skydio.",
    file: "companies/axon-enterprise.html"
  },

  {
    slug: "lam-research",
    name: "Lam Research",
    ticker: "Nasdaq: LRCX",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Semiconductor Equipment",
    tags: ["Semiconductors", "Equipment", "AI Capex", "Cyclical", "Net Cash"],
    dateFeatured: "2026-11-10",
    price: "$221.31",
    score: "9 / 14",
    martinero: 69,
    momentum: { status: "steady", recent: 26.0, prior: 23.7 },
    quarterYoY: { period: "Q1 FY2027 (Sep 2026)", growth: 54.4 },
    blurb: "Lam Research makes etch, deposition and clean tools for chipmakers and earns about 36% of revenue from services on its installed base. FY2026 (June) revenue was $23.2B (+26%) with a 35.3% operating margin, and the Sep-2026 quarter was a record at $8.22B (+54% YoY). The shares closed at $221.31 on Nov 9, about 50% below the 52-week high, after a sharp chip-equipment sell-off and a new $25B buyback.",
    file: "companies/lam-research.html"
  },

  {
    slug: "duolingo",
    name: "Duolingo",
    ticker: "Nasdaq: DUOL",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Consumer Internet / EdTech",
    tags: ["EdTech", "Consumer Apps", "Subscription", "Net Cash", "Dual-Class"],
    dateFeatured: "2026-11-10",
    price: "$154.25",
    score: "10 / 14",
    martinero: 82,
    momentum: { status: "steady", recent: 38.7, prior: 40.8 },
    quarterYoY: { period: "Q3 2026", growth: 13.7 },
    blurb: "Duolingo runs the largest freemium language-learning app, with 84% of revenue from subscriptions. Revenue grew from $251M (FY2021) to $1.04B (FY2025) with positive operating income and a 35.6% FCF margin, but Q3 2026 growth slowed to +14% while daily users grew +29%. The shares closed at $154.25 on Nov 9 after a 26% jump on Nov 4.",
    file: "companies/duolingo.html"
  },

  {
    slug: "fair-isaac",
    name: "Fair Isaac Corporation",
    ticker: "NYSE: FICO",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Credit scoring & decision analytics software",
    tags: ["Credit scores", "Mortgage exposure", "Negative equity", "Debt-funded buybacks", "Regulatory risk"],
    dateFeatured: "2026-11-10",
    price: "$723.76",
    score: "11 / 14",
    martinero: 81,
    momentum: { status: "accelerating", recent: 27.3, prior: 15.9 },
    quarterYoY: { period: "Q4 FY2026 (Sep 2026)", growth: 27.4 },
    blurb: "Fair Isaac owns the FICO Score, the dominant US consumer credit score, and a decisioning and fraud software business. FY2026 (Sep year-end) revenue rose 27% to $2.53B at a 49.9% GAAP operating margin and 86% gross margin. The shares are about 61% below their 52-week high after regulators and bureau-owned VantageScore challenged its mortgage-score pricing, and net debt is $5.0B after debt-funded buybacks.",
    file: "companies/fair-isaac.html"
  },

  {
    slug: "ibm",
    name: "International Business Machines",
    ticker: "NYSE: IBM",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "IT Services & Enterprise Software (Hybrid Cloud/AI)",
    tags: ["Software", "IT Services", "Mainframe", "Hybrid Cloud", "AI", "Dividend Aristocrat-style", "Quantum", "Acquisitive"],
    dateFeatured: "2026-11-11",
    price: "$244.53",
    score: "8 / 14",
    martinero: 60,
    momentum: { status: "accelerating", recent: 7.6, prior: 1.4 },
    quarterYoY: { period: "Q3 2026", growth: 4.7 },
    blurb: "IBM is a hybrid-cloud and AI company whose Software segment (Red Hat, HashiCorp, Confluent) now earns most of its segment profit, alongside Consulting, Infrastructure (mainframe) and a captive Financing arm. Revenue grew 7.6% in FY2025 and 4.7% in Q3 2026, and operating margin rose from 9.7% in FY2021 to 18.7% on software mix. Acquisition goodwill is large ($88.5B with intangibles), there are no buybacks, and the dividend has been paid every year since 1916.",
    file: "companies/ibm.html"
  },

  {
    slug: "applied-materials",
    name: "Applied Materials",
    ticker: "Nasdaq: AMAT",
    sector: "Technology",
    industry: "Technology",
    subIndustry: "Semiconductor Equipment",
    tags: ["Semiconductors", "Wafer Fab Equipment", "AI Infrastructure", "China Exposure"],
    dateFeatured: "2026-11-16",
    price: "$370.50",
    score: "7 / 14",
    martinero: 60,
    momentum: { status: "accelerating", recent: 21.4, prior: 4.4 },
    quarterYoY: { period: "Q4 FY2026 (Oct 2026)", growth: 53.1 },
    blurb: "Applied Materials is one of the five large wafer-fab-equipment makers, with leading positions in deposition, CMP, implant and e-beam, plus a services arm (AGS) that was 20% of FY2026 revenue. FY2026 (ended Oct 25, 2026) revenue was a record $34.45B (+21.4%) with a 32.2% GAAP operating margin; China was 27% of revenue and net cash was $2.8B. The shares are about 49% below their Jun 30, 2026 close.",
    file: "companies/applied-materials.html"
  },

  {
    slug: "signet-jewelers",
    name: "Signet Jewelers",
    ticker: "NYSE: SIG",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Jewellery Retail",
    tags: ["Jewellery", "Share Buybacks", "Net Cash"],
    dateFeatured: "2026-11-16",
    price: "$93.63",
    score: "7 / 14",
    martinero: 50,
    momentum: { status: "accelerating", recent: 1.6, prior: -6.5 },
    quarterYoY: { period: "Q3 FY2027 (Oct 2026)", growth: -3.3 },
    blurb: "Signet is the world's largest specialty diamond-jewellery retailer (Kay, Zales, Jared, Blue Nile, H.Samuel), with about 2,500 stores in the US, Canada and the UK. Q3 FY2027 sales fell 3.3% as bridal demand weakened, while adjusted operating income rose 55% to $49.6M, helped by about $21M of tariff refunds. There is no financial debt, the share count is down about a third since FY2022, and the shares trade at ~9.7x trailing GAAP earnings.",
    file: "companies/signet-jewelers.html"
  },

  {
    slug: "chow-tai-fook",
    name: "Chow Tai Fook Jewellery Group",
    ticker: "HKEX: 1929",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Jewellery Retail",
    tags: ["Jewellery", "Gold", "China Consumer", "Controlling Family"],
    dateFeatured: "2026-11-16",
    price: "HK$11.81",
    score: "9 / 14",
    martinero: 61,
    momentum: { status: "accelerating", recent: 5.3, prior: -17.5 },
    quarterYoY: { period: "Q2 FY2027 (retail sales value)", growth: -0.5 },
    blurb: "Hong Kong-listed jewellery retailer and brand controlled by the Cheng family, with about 80% of revenue from Chinese Mainland. FY2026 (year to 31 Mar 2026) was a record: revenue HK$94.4B (+5.3%), operating margin about 20% and net profit HK$9.0B (+52%), helped by a rising gold price. Group retail sales value was -0.5% in the quarter to Sep 2026 as Mainland stores closed, and the company flagged H1 FY2027 net profit up 90-100%.",
    file: "companies/chow-tai-fook.html"
  },

  {
    slug: "titan-company",
    name: "Titan Company Ltd",
    ticker: "NSE: TITAN",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Jewellery & Watches Retail",
    tags: ["Jewellery", "Watches", "India", "Tata Group", "Gold"],
    dateFeatured: "2026-11-16",
    price: "₹4,844.90",
    score: "9 / 14",
    martinero: 68,
    momentum: { status: "accelerating", recent: 44.9, prior: 18.3 },
    quarterYoY: { period: "Q2 FY2027 (Sep 2026)", growth: 10.1 },
    blurb: "Tata Group-controlled Titan is India's largest branded jewellery retailer (Tanishq, Mia, Zoya, CaratLane, Damas in the GCC) and its largest watch maker. Statutory revenue grew about 32% a year over FY22-26 (March year-ends), with capex near 1% of revenue and a flat share count. Q2 FY2027 profit was flattered by a customs-duty inventory gain and a non-cash Damas put-option credit, and the shares trade at about 61x GAAP trailing earnings, below their own five-year average.",
    file: "companies/titan-company.html"
  },

  {
    slug: "brilliant-earth",
    name: "Brilliant Earth Group, Inc.",
    ticker: "Nasdaq: BRLT",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Jewellery Retail",
    tags: ["Jewellery", "Short Listing History", "Founder-Controlled", "Net Cash"],
    dateFeatured: "2026-11-16",
    price: "$1.16",
    score: "5 / 14",
    martinero: 27,
    momentum: { status: "accelerating", recent: 3.6, prior: -5.4 },
    quarterYoY: { period: "Q3 2026", growth: 2.3 },
    blurb: "Founder-controlled, asset-light online and showroom retailer of ethically sourced diamond and fine jewelry, listed on Nasdaq in September 2021. Gross margin has risen from 49% to 57% since FY2021 and the balance sheet holds $76M of cash with no borrowings. Revenue growth has slowed to low single digits and GAAP operating income has turned into a loss (-1.2% margin in FY2025). The shares are about 94% below the $20 IPO price.",
    file: "companies/brilliant-earth.html"
  },

  {
    slug: "pandora",
    name: "Pandora A/S",
    ticker: "Nasdaq Copenhagen: PNDORA",
    sector: "Consumer Discretionary",
    industry: "Consumer Discretionary",
    subIndustry: "Jewellery",
    tags: ["Jewellery", "Denmark", "Buybacks"],
    dateFeatured: "2026-11-17",
    price: "DKK 933.00",
    score: "7 / 14",
    martinero: 55,
    momentum: { status: "decelerating", recent: 2.7, prior: 12.6 },
    quarterYoY: { period: "Q3 2026", growth: 6.8 },
    blurb: "Pandora is the Copenhagen-based maker of charm bracelets and the world's largest jewellery brand by volume (company claim). It earns a gross margin of about 79%, an EBIT margin of about 24% and a ROIC near 27%, and it has cut its share count by about a quarter since 2021. Q3 2026 organic growth was 6% (LFL +4%), but 370bp of the Q3 EBIT margin came from a one-off US tariff refund.",
    file: "companies/pandora.html"
  },

  {
    slug: "krystal-biotech",
    name: "Krystal Biotech, Inc.",
    ticker: "Nasdaq: KRYS",
    sector: "Healthcare",
    industry: "Biopharmaceuticals",
    subIndustry: "Gene Therapy / Rare-Disease Biotech",
    tags: ["Gene Therapy","Rare Disease","Single Product","Founder-Led","Net Cash"],
    dateFeatured: "2026-11-18",
    price: "$298.55",
    score: "9 / 14",
    martinero: 86,
    momentum: { status: "decelerating", recent: 33.9, prior: 473.0 },
    quarterYoY: { period: "Q3 2026", growth: 30.2 },
    blurb: "Pittsburgh-based commercial-stage gene-therapy company whose only product, Vyjuvek, treats dystrophic epidermolysis bullosa and is rolling out in Europe and Japan. FY2025 revenue was $389.1M (+33.9%) with a ~94% gross margin, 41% GAAP operating margin and $1.2B of cash. The pipeline spans dermatology, eye, respiratory and inhaled oncology, and a $400M buyback was authorised in Nov 2026. Four criteria are N/A because of the short commercial history, so the index is not directly comparable with fully scored companies; single-product concentration is the main risk.",
    file: "companies/krystal-biotech.html"
  },

  {
    slug: "rocket-lab",
    name: "Rocket Lab Corporation",
    ticker: "Nasdaq: RKLB",
    sector: "Industrials",
    industry: "Aerospace & Defense",
    subIndustry: "Space Launch & Spacecraft",
    tags: ["Space", "Launch", "Aerospace & Defense", "Pre-profit", "High growth"],
    dateFeatured: "2026-11-23",
    price: "$45.42",
    score: "4 / 14",
    martinero: 36,
    momentum: { status: "decelerating", recent: 38.0, prior: 78.3 },
    quarterYoY: { period: "Q3 2026", growth: 72.7 },
    blurb: "Rocket Lab is a US launch and space-systems company. It flies the Electron rocket (100 launches by Nov 2026) and builds spacecraft and components. Q3 2026 revenue was a record $267.8M (+72.7% YoY), with backlog of about $3.57B and net cash of about $4.70B. It is still loss-making (FY25 operating margin -38.0%) and the share count is up about 42% since FY21; it fails the tenbagger check on size (~$29B cap) and dilution.",
    file: "companies/rocket-lab.html"
  },

  {
    slug: "zeta-global",
    name: "Zeta Global Holdings Corp.",
    ticker: "NYSE: ZETA",
    sector: "Technology",
    industry: "Software",
    subIndustry: "Marketing Cloud / AI Marketing Software",
    tags: ["Software", "AI", "Marketing Technology", "GAAP Profit Inflection", "Founder-led"],
    dateFeatured: "2026-11-24",
    price: "$32.43",
    score: "5 / 14",
    martinero: 44,
    momentum: { status: "decelerating", recent: 29.7, prior: 38.0 },
    quarterYoY: { period: "Q3 2026", growth: 46.1 },
    blurb: "Zeta Global sells an AI-driven marketing cloud (Zeta Marketing Platform, first-party data and identity graph) to large enterprises, co-founded by David Steinberg and John Sculley. Q3 2026 revenue was $492.7M (+46.1% YoY, +30% excluding Marigold and political revenue), with GAAP operating margin of 9.3%, GAAP net income of $38.3M and free cash flow of $81.5M. FY2025 was the first year of positive GAAP operating income, while the share count is up about 23% since FY21.",
    file: "companies/zeta-global.html"
  },

  {
    slug: "transmedics",
    name: "TransMedics Group, Inc.",
    ticker: "Nasdaq: TMDX",
    sector: "Healthcare",
    industry: "Medical Devices & Services",
    subIndustry: "Organ Transplant Perfusion & Logistics",
    tags: ["Organ transplant", "Medical devices", "Logistics/aviation", "Founder-led", "Convertible debt"],
    dateFeatured: "2026-11-25",
    price: "$93.42",
    score: "4 / 14",
    martinero: 59,
    momentum: { status: "decelerating", recent: 37.1, prior: 82.7 },
    quarterYoY: { period: "Q3 2026", growth: 41.1 },
    blurb: "TransMedics makes the Organ Care System, a portable device that keeps donor hearts, lungs and livers warm and perfused. Through its National OCS Program it also sells procurement and air logistics on its own aircraft. Revenue grew from $30M in FY2021 to $605M in FY2025, and Q3 2026 revenue was a record $203.0M (+41%) with FY2026 guidance raised to $764-774M. The stock trades at about 4.5x sales, but returns on capital, dilution and gross margin trend weigh on the score.",
    file: "companies/transmedics.html"
  },

  {
    slug: "samsara",
    name: "Samsara Inc.",
    ticker: "NYSE: IOT",
    sector: "Technology",
    industry: "Software",
    subIndustry: "Connected Operations / Fleet Telematics & IoT Software",
    tags: ["Software", "IoT", "Fleet telematics", "AI", "Founder-led", "Dual-class"],
    dateFeatured: "2026-11-26",
    price: "$43.50",
    score: "7 / 14",
    martinero: 59,
    momentum: { status: "decelerating", recent: 29.6, prior: 33.3 },
    quarterYoY: { period: "Q3 FY2027", growth: 30.1 },
    blurb: "Samsara sells a subscription Connected Operations Platform (fleet telematics, AI dashcams and video safety, equipment and asset monitoring, IoT sensors) to transportation, construction, field services, utilities and other physical-operations customers. ARR reached $2.263B (+30%) in Q3 FY2027, and GAAP operating margin jumped to 8.3% in the fifth straight quarter of GAAP net profit, though it is only 3.4% over twelve months. The founders control about 78% of votes through ten-vote Class B shares.",
    file: "companies/samsara.html"
  },

  {
    slug: "symbotic",
    name: "Symbotic Inc.",
    ticker: "Nasdaq: SYM",
    sector: "Industrials",
    industry: "Machinery & Automation",
    subIndustry: "Warehouse Automation & Robotics",
    tags: ["Warehouse Automation","Robotics","AI","Founder-Controlled","Customer Concentration"],
    dateFeatured: "2026-11-27",
    price: "$38.02",
    score: "6 / 14",
    martinero: 62,
    momentum: { status: "steady", recent: 24.8, prior: 25.7 },
    quarterYoY: { period: "Q4 FY2026", growth: 25.7 },
    blurb: "Symbotic sells AI-enabled robotic warehouse systems, software and services, mainly to Walmart (about 87% of FY2026 revenue). FY2026 revenue was $2.8B (+25%), with a first full year of GAAP net income ($133M) and a $22.3B backlog. Cash is $2.0B, but $1.9B of deferred revenue (customer deposits) sits against it.",
    file: "companies/symbotic.html"
  },

  {
    slug: "cloudflare",
    name: "Cloudflare, Inc.",
    ticker: "NYSE: NET",
    sector: "Technology",
    industry: "Software",
    subIndustry: "Edge Cloud / Network Security & Developer Platform",
    tags: ["Software","Cybersecurity","Edge cloud","AI inference","Founder-led","Dual-class"],
    dateFeatured: "2026-12-01",
    price: "$331.28",
    score: "4 / 14",
    martinero: 40,
    momentum: { status: "steady", recent: 29.8, prior: 28.8 },
    quarterYoY: { period: "Q3 2026", growth: 39.2 },
    blurb: "Cloudflare runs a global edge network and sells application security, Zero Trust and a developer platform (Workers, AI inference). Q3 2026 revenue grew 39% to $782.5M, the fastest in nearly four years, with a record 17.5% non-GAAP operating margin but a GAAP operating loss of 8.7% and gross margin down to 71.2%. Co-founders Prince and Zatlyn control the vote through ten-vote Class B shares, and the stock trades at about 43x trailing sales.",
    file: "companies/cloudflare.html"
  },

  {
    slug: "rheinmetall",
    name: "Rheinmetall AG",
    ticker: "Xetra: RHM",
    sector: "Industrials",
    industry: "Aerospace & Defense",
    subIndustry: "Defense Land Systems & Ammunition",
    tags: ["Defense","Ammunition","Land Systems","German Defence Budget","NATO Rearmament"],
    dateFeatured: "2026-12-02",
    price: "€784.80",
    score: "7 / 14",
    martinero: 66,
    momentum: { status: "decelerating", recent: 28.8, prior: 35.9 },
    quarterYoY: { period: "Q3 2026", growth: 36.0 },
    blurb: "Rheinmetall is Germany's largest defence group, making ammunition, armoured vehicles, air defence, digital systems and (since the NVL deal) naval vessels, while its automotive arm is divested. FY2025 sales grew 28.8% to €9.9B at an 18.5% operating margin, and the Sep 2026 backlog is a record €78.0B. The shares have fallen about 50% in 2026 after two sales-guidance cuts and a reset of the 2030 sales target to €33-37B.",
    file: "companies/rheinmetall.html"
  },

  {
    slug: "coca-cola",
    name: "The Coca-Cola Company",
    ticker: "NYSE: KO",
    sector: "Consumer Staples",
    industry: "Food & Beverage",
    subIndustry: "Soft Drinks & Concentrates",
    tags: ["Dividend Aristocrat","Duopoly","Concentrate Model","Berkshire Holding"],
    dateFeatured: "2026-12-03",
    price: "$94.58",
    score: "8 / 14",
    martinero: 58,
    momentum: { status: "steady", recent: 1.9, prior: 2.9 },
    quarterYoY: { period: "Q3 2026", growth: 7.4 },
    blurb: "The world's largest non-alcoholic beverage company sells high-margin concentrates through bottlers, with a 28.7% GAAP operating margin, ROIC near 20%, ~1.5x net debt/EBITDA and 64 straight annual dividend increases. Growth is single-digit (+5.5% revenue CAGR FY21-25; Q3 2026 +7%, volume +5%), FY2025 free cash flow was cut by a $6.07B fairlife payment, and the stock trades about 10% above its own five-year average P/E. Berkshire Hathaway has held it since 1988.",
    file: "companies/coca-cola.html"
  },

  {
    slug: "fis",
    name: "Fidelity National Information Services (FIS)",
    ticker: "NYSE: FIS",
    sector: "Financials",
    industry: "Financial Services",
    subIndustry: "Banking & Payments Technology",
    tags: ["FinTech","Turnaround","High Debt"],
    dateFeatured: "2026-12-12",
    price: "$22.91",
    score: "8 / 14",
    martinero: 58,
    momentum: { status: "accelerating", recent: 5.4, prior: 3.1 },
    quarterYoY: { period: "Q3 2026", growth: 27.1 },
    blurb: "Bank core-processing, payments and capital-markets technology provider that sold 55% of Worldpay in 2024 and closed the $13.5B Total Issuing Solutions (ex-TSYS issuer) purchase and the sale of its remaining 45% Worldpay stake on Jan 9, 2026. Q3 2026 revenue rose 27% reported but only 3.7% pro forma, and FIS cut 2026 guidance on Nov 4; the shares fell 24% that day and now trade near 4x adjusted earnings with net debt of 3.7x EBITDA and a 7.7% dividend yield.",
    file: "companies/fis.html"
  },

  {
    slug: "sony",
    name: "Sony Group Corporation",
    ticker: "TSE: 6758 · NYSE ADR: SONY",
    sector: "Entertainment, Gaming, Music & Image Sensors",
    industry: "Consumer Discretionary",
    subIndustry: "Diversified Entertainment & Electronics",
    tags: [],
    dateFeatured: "2026-12-14",
    price: "¥4,091",
    score: "8 / 14",
    martinero: 64,
    momentum: { status: "decelerating", recent: 3.7, prior: 6.9 },
    quarterYoY: { period: "Q2 FY2026", growth: 10.3 },
    blurb: "Diversified entertainment and technology group (PlayStation, Music, Pictures, consumer electronics, image sensors); Financial Services was spun off in Oct 2025, so figures are on a continuing-operations basis. Q2 FY2026 sales rose 10% (about 4% at constant currency) and operating income 45% to ¥622B, and FY2026 guidance was raised to ¥1.87T of operating income. Strong FCF conversion, about zero net debt and a shrinking share count, offset by 10% revenue and 8% EBIT CAGRs, an 11.6% margin, a 6% P/E premium to its own history and no insider stake.",
    file: "companies/sony.html"
  },

  {
    slug: "safran",
    name: "Safran SA",
    ticker: "Euronext Paris: SAF",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aerospace Engines & Equipment",
    tags: ["Aerospace", "Aero Engines", "Aftermarket Services", "CFM JV", "Buybacks"],
    dateFeatured: "2026-12-15",
    price: "€325.40",
    score: "12 / 14",
    martinero: 84,
    momentum: { status: "decelerating", recent: 14.7, prior: 17.8 },
    quarterYoY: { period: "Q3 2026", growth: 14.7 },
    blurb: "French aerospace and defence group behind the CFM LEAP engine (50/50 with GE), plus landing gear, nacelles, electrical systems, cabin interiors and defence electronics. Q3 2026 adjusted revenue rose 14.7% to €9.0B, and 2026 guidance was raised in July to €6.4-6.5B recurring operating income and €4.7-4.9B free cash flow. It has net cash, a €5B buyback running and a pending ~€3.65B THEON defence-optronics acquisition.",
    file: "companies/safran.html"
  },

  {
    slug: "boeing",
    name: "The Boeing Company",
    ticker: "NYSE: BA",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Commercial Aircraft Manufacturing",
    tags: ["Duopoly", "Turnaround", "Defense", "Negative FCF", "Heavy Dilution"],
    dateFeatured: "2026-12-15",
    price: "$159.87",
    score: "3 / 14",
    martinero: 18,
    momentum: { status: "accelerating", recent: 34.5, prior: -14.5 },
    quarterYoY: { period: "Q3 2026", growth: 3.9 },
    blurb: "One half of the large-jet duopoly with Airbus, with a record $745B backlog including more than 6,300 commercial airplanes. It has had no underlying operating profit in any of the last five fiscal years, and net debt is about $25B. Q3 2026 revenue was $24.2B, Commercial Airplanes lost $697M, free cash flow turned positive at $0.5B, and the shares fell 10.7% on the report.",
    file: "companies/boeing.html"
  },

  {
    slug: "howmet",
    name: "Howmet Aerospace Inc.",
    ticker: "NYSE: HWM",
    sector: "Industrials",
    industry: "Industrials",
    subIndustry: "Aerospace Engine Components & Fasteners",
    tags: ["Aerospace", "Jet Engine Components", "Gas Turbines", "Aftermarket Spares", "Defense", "Buybacks"],
    dateFeatured: "2026-12-15",
    price: "$234.27",
    score: "10 / 14",
    martinero: 76,
    momentum: { status: "steady", recent: 11.1, prior: 11.9 },
    quarterYoY: { period: "Q3 2026", growth: 29.4 },
    blurb: "Howmet Aerospace makes the turbine blades, vanes and rings inside jet engines and industrial gas turbines, plus aerospace fasteners, airframe structures and forged truck wheels, and it supplies GE, RTX/Pratt, Safran and Rolls-Royce. FY2025 revenue rose 11.1% to $8.25B at a 25.5% operating margin, and Q3 2026 revenue grew 29% (25% organic) with gas turbines up 45%. FY2026 guidance has been raised three times, to $10.3B of revenue and $5.50 adjusted EPS. At about 46x trailing GAAP earnings the stock trades above its own year-end average.",
    file: "companies/howmet.html"
  },

  {
    slug: "constellation-energy",
    name: "Constellation Energy Corporation",
    ticker: "NASDAQ: CEG",
    sector: "Nuclear & Independent Power Generation",
    industry: "Utilities",
    subIndustry: "Independent Power Producers & Nuclear Generation",
    tags: ["Nuclear power", "Data-center power", "Calpine acquisition", "Independent power producer", "Utilities"],
    dateFeatured: "2026-12-16",
    price: "$235.70",
    score: "5 / 14",
    martinero: 54,
    momentum: { status: "accelerating", recent: 8.3, prior: -5.4 },
    quarterYoY: { period: "Q3 2026", growth: 45.4 },
    blurb: "Constellation operates the largest US nuclear fleet and, since the Calpine acquisition closed on Jan 7, 2026, about 55 GW including gas and geothermal, plus a retail supply business. Q3 2026 revenue was $9.55B (+45.4% reported, mostly Calpine) with adjusted EPS of $5.06, and FY2026 guidance was raised to $12.50-12.80. About 8,500 MW of long-term deals were signed in 2026, including Microsoft, Meta, Amazon and Google. All required Calpine divestitures are complete.",
    file: "companies/constellation-energy.html"
  },

  {
    slug: "linde",
    name: "Linde plc",
    ticker: "NASDAQ: LIN",
    sector: "Industrial Gases",
    industry: "Materials",
    subIndustry: "Industrial Gases",
    tags: ["Industrial Gases", "Materials", "Dividend Aristocrat", "Long-term Contracts", "Oligopoly"],
    dateFeatured: "2026-12-17",
    price: "$487.88",
    score: "9 / 14",
    martinero: 55,
    momentum: { status: "accelerating", recent: 3.0, prior: 0.5 },
    quarterYoY: { period: "Q3 2026", growth: 9.2 },
    blurb: "Linde is the world's largest industrial gases company, supplying oxygen, nitrogen, hydrogen and specialty gases through on-site plants, bulk delivery and cylinders, and building gas plants for third parties. Gross margin rose from 41.7% (FY2022) to 48.8% (FY2025). Q3 2026 sales were a record $9.4B (+9%), but free cash flow has fallen as capex reached about 15% of sales.",
    file: "companies/linde.html"
  },

  {
    slug: "advantest",
    name: "Advantest Corporation",
    ticker: "TSE: 6857",
    sector: "Semiconductor Test Equipment",
    industry: "Semiconductors",
    subIndustry: "Semiconductor Test Equipment",
    tags: ["Semiconductors", "AI", "Japan", "Test Equipment"],
    dateFeatured: "2026-12-18",
    price: "¥29,285",
    score: "12 / 14",
    martinero: 85,
    momentum: { status: "decelerating", recent: 44.7, prior: 60.3 },
    quarterYoY: { period: "Q2 FY2026 (Jul–Sep 2026)", growth: 81.7 },
    blurb: "Advantest is a Tokyo-based maker of automatic test equipment for semiconductors, including SoC testers for AI and logic chips and memory testers. It reports a 65% share of its market (company figure). Revenue was ¥1,128.6bn in the year to March 2026 (Advantest's FY2025) at a 44.2% operating margin, and the company is in net cash.",
    file: "companies/advantest.html"
  },

  {
    slug: "medtronic",
    name: "Medtronic plc",
    ticker: "NYSE: MDT",
    sector: "Medical Devices",
    industry: "MedTech",
    subIndustry: "Medical Devices",
    tags: ["Medical Devices", "Cardiac Ablation", "Surgical Robotics", "Dividend Growth", "MiniMed Split-off"],
    dateFeatured: "2026-12-21",
    price: "$93.21",
    score: "7 / 14",
    martinero: 42,
    momentum: { status: "accelerating", recent: 8.4, prior: 3.6 },
    quarterYoY: { period: "Q2 FY2027 (Aug-Oct 2026)", growth: 4.5 },
    blurb: "Medtronic is one of the largest pure-play medical-device makers. It sells cardiovascular (pacemakers, ablation, structural heart), neuroscience (spine, neuromodulation) and medical-surgical products. FY2026 (year to Apr 24, 2026) revenue grew 8.4% to $36.4B, but over FY2022-26 revenue compounded at only 3.5%, EBIT at 1.5% and FCF fell 2.4% a year. The MiniMed diabetes unit was split off on Oct 15, 2026, and the Hugo surgical robot is tracked as a watch item against Intuitive Surgical.",
    file: "companies/medtronic.html"
  },

  {
    slug: "johnson-johnson",
    name: "Johnson & Johnson",
    ticker: "NYSE: JNJ",
    sector: "Healthcare",
    industry: "Healthcare",
    subIndustry: "Diversified Healthcare (Pharma & MedTech)",
    tags: ["Pharma", "MedTech", "Oncology", "Surgical Robotics", "Dividend Growth", "Orthopaedics Spin-off"],
    dateFeatured: "2026-12-24",
    price: "$256.17",
    score: "6 / 14",
    martinero: 50,
    momentum: { status: "steady", recent: 6.1, prior: 4.3 },
    quarterYoY: { period: "Q3 2026", growth: 5.9 },
    blurb: "Johnson & Johnson is the world's largest diversified healthcare group, split into Innovative Medicine (64% of sales: oncology, immunology, neuroscience) and MedTech (36%: cardiovascular, surgery, orthopaedics, vision). Q3 2026 sales rose 5.9% to $25.4B at a ~26-28% operating margin, and 2026 guidance was raised. Figures are continuing operations ex-Kenvue, with the DePuy Synthes orthopaedics separation still pending.",
    file: "companies/johnson-johnson.html"
  },

  {
    slug: "vistra",
    name: "Vistra Corp.",
    ticker: "NYSE: VST",
    sector: "Integrated Power Producers & Retail Electricity",
    industry: "Utilities",
    subIndustry: "Integrated Power Producers & Retail Electricity",
    tags: ["Power Generation", "Retail Electricity", "Nuclear", "Natural Gas", "Data Center Power", "Buybacks"],
    dateFeatured: "2026-12-27",
    price: "$148.74",
    score: "5 / 14",
    martinero: 55,
    momentum: { status: "decelerating", recent: 3.0, prior: 16.5 },
    quarterYoY: { period: "Q3 2026", growth: 27.7 },
    blurb: "Vistra is a Texas-based integrated power company with a large competitive retail electricity business (TXU Energy) and a gas, nuclear, coal, solar and battery fleet across ERCOT and PJM. Q3 2026 revenue rose 27.7% and Ongoing Operations adjusted EBITDA rose about 50% to $2.38B, while GAAP results swing with unrealized hedge gains (+$559m in Q3). Net debt is ~$19B (~2.5x EBITDA) and the Cogentrix gas-plant acquisition closed in October 2026.",
    file: "companies/vistra.html"
  },

  {
    slug: "ge-vernova",
    name: "GE Vernova Inc.",
    ticker: "NYSE: GEV",
    sector: "Power Generation & Grid Equipment",
    industry: "Industrials",
    subIndustry: "Power Generation & Grid Equipment",
    tags: ["Gas Turbines", "Data Center Power", "Grid Equipment", "Wind Power", "GE Spin-off"],
    dateFeatured: "2026-12-28",
    price: "$813.74",
    score: "9 / 14",
    martinero: 69,
    momentum: { status: "accelerating", recent: 9.0, prior: 5.1 },
    quarterYoY: { period: "Q3 2026", growth: 26.8 },
    blurb: "GE Vernova, spun off from General Electric in April 2024, makes gas turbines, grid equipment and wind turbines. Q3 2026 revenue rose 26.8% (18% organic), backlog reached $197B and gas equipment under contract hit 122 GW, while Wind has lost money every year since FY2022. It holds $12.6B of net cash, but customer advances drive its cash flow, and its trailing P/E of about 21x is flattered by the Prolec GE gain and a tax benefit (about 34.5x forward).",
    file: "companies/ge-vernova.html"
  },

  {
    slug: "teradyne",
    name: "Teradyne, Inc.",
    ticker: "NASDAQ: TER",
    sector: "Semiconductor Test Equipment",
    industry: "Semiconductors",
    subIndustry: "Semiconductor Test Equipment",
    tags: ["Semiconductors", "AI", "Test Equipment", "Robotics", "Buybacks"],
    dateFeatured: "2026-12-29",
    price: "$228.06",
    score: "8 / 14",
    martinero: 54,
    momentum: { status: "accelerating", recent: 13.1, prior: 5.4 },
    quarterYoY: { period: "Q3 2026", growth: 69.8 },
    blurb: "Teradyne is the strong #2 in semiconductor test equipment behind Advantest and also owns Universal Robots and MiR. Q3 2026 revenue rose 69.8% to $1,306m on AI compute and memory demand, but FY2025 was still below the FY2021 cyclical peak, so all three four-year growth rates are negative. The shares trade at 26.2x trailing GAAP earnings, against a five-year year-end average of 36.7x.",
    file: "companies/teradyne.html"
  },

  {
    slug: "lockheed-martin",
    name: "Lockheed Martin Corporation",
    ticker: "NYSE: LMT",
    sector: "Aerospace & Defense",
    industry: "Aerospace & Defense",
    subIndustry: "Defense Prime Contractor",
    tags: ["Defense", "Aerospace", "Missiles & Munitions", "US Defense Budget", "Dividend growth"],
    dateFeatured: "2026-12-30",
    price: "$627.32",
    score: "6 / 14",
    martinero: 49,
    momentum: { status: "steady", recent: 5.6, prior: 5.1 },
    quarterYoY: { period: "Q3 2026", growth: 11.3 },
    blurb: "Lockheed Martin is the world's largest arms producer by revenue, with the F-35 at 27% of 2025 sales and the U.S. Government at 72%. Seven-year PAC-3 and THAAD awards lifted backlog to a record $292.0B and Q3 2026 sales rose 11.3%, but program losses in 2024 and 2025 left FY2025 operating profit and free cash flow below FY2021. The shares trade at 22.3x trailing GAAP earnings, against a five-year year-end average of 19.8x.",
    file: "companies/lockheed-martin.html"
  },

  {
    slug: "nike",
    name: "NIKE, Inc.",
    ticker: "NYSE: NKE",
    sector: "Athletic Footwear & Apparel",
    industry: "Consumer Discretionary",
    subIndustry: "Athletic Footwear & Apparel",
    tags: ["Sportswear", "Footwear", "Turnaround", "Tariffs", "China Exposure", "Dividend"],
    dateFeatured: "2027-01-01",
    price: "$32.44",
    score: "8 / 14",
    martinero: 46,
    momentum: { status: "accelerating", recent: 0.2, prior: -9.8 },
    quarterYoY: { period: "Q2 FY2027", growth: -11.3 },
    blurb: "Nike is the world's largest seller of athletic footwear and apparel, with 22.9% of global sports footwear in 2025, down about three points in a year (Euromonitor, via Reuters). Under CEO Elliott Hill it is cutting supply and resetting Sportswear, Jordan and China: Q2 FY2027 sales fell 11.3% and FY2027 guidance is for a high-single-digit decline. The 16.9x trailing P/E is flattered by a $986m expected tariff recovery; the forward P/E is 27.7x.",
    file: "companies/nike.html"
  },

  {
    slug: "vertex",
    name: "Vertex Pharmaceuticals",
    ticker: "NASDAQ: VRTX",
    sector: "Biopharmaceuticals",
    industry: "Biotechnology",
    subIndustry: "Cystic Fibrosis & Specialty Biotech",
    tags: ["Near-Monopoly", "Cystic Fibrosis", "Gene Editing", "Pain", "Kidney Disease", "Net Cash"],
    dateFeatured: "2027-01-02",
    price: "$512.51",
    score: "7 / 14",
    martinero: 62,
    momentum: { status: "decelerating", recent: 8.9, prior: 11.7 },
    quarterYoY: { period: "Q3 2026", growth: 11.8 },
    blurb: "The clear leader in cystic fibrosis medicines, which still bring in 95% of sales, now expanding into gene editing (Casgevy), pain (Journavx), rare endocrine diseases (Crinetics) and kidney disease. Q3 2026 revenue rose 11.8% to $3.44B, and the company still has net cash after the $10B Crinetics purchase. It scores well on margin, market position, ROIC and balance sheet; it misses on growth rates, cash conversion, gross-margin trend, insider ownership and a P/E above its own average.",
    file: "companies/vertex.html"
  },

  // Add the next company below this line, as a new {...} block ⬇

];
