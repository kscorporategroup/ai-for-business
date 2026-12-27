/* ==========================================================================
   AI for Business — Educational Content, Curriculum, Prompt Lab & Quiz Data
   ========================================================================== */

window.AIB_DATA = {
  roleLabels: {
    owner: "Business Owner",
    marketer: "Marketer",
    online: "Online Retailer",
    offline: "Offline Retailer"
  },

  tracks: {
    owner: {
      badge: "Track 01 · Executive & Operations Leadership",
      title: "AI for Business Owners & Founders",
      description:
        "Turn scattered spreadsheets, repetitive team admin, and slow decision cycles into automated executive systems. Learn how to identify your top 3 ROI use cases and roll out AI safely across your team.",
      workflows: [
        {
          title: "Automated Weekly KPI & Cash-Flow Briefs",
          desc: "Summarize P&L, sales pipeline, and margin variances into a 1-page Monday executive digest."
        },
        {
          title: "Instant SOP & Onboarding Playbooks",
          desc: "Convert voice memos and screen recordings into standardized training manuals for new hires."
        },
        {
          title: "Vendor & Contract Risk Reviews",
          desc: "Flag unfavorable renewal clauses, hidden fees, and SLA gaps in minutes before signing."
        },
        {
          title: "90-Day AI Rollout & Data Governance",
          desc: "Set clear team usage policies so sensitive customer and financial data stays protected."
        }
      ],
      kpis: [
        { label: "Target Time Saved", value: "8–12 hrs / week" },
        { label: "Recommended Pace", value: "2.5 hrs / week" },
        { label: "Technical Level", value: "Zero Coding" },
        { label: "First Quick Win", value: "Within 48 Hours" }
      ],
      tools: ["Executive LLM Prompts", "Meeting AI", "Spreadsheet Copilots", "No-Code Automations", "SOP Builders"]
    },
    marketer: {
      badge: "Track 02 · Growth, Content & Performance",
      title: "AI for Marketers & Growth Teams",
      description:
        "Multiply creative velocity without losing your brand voice. Build repeatable AI pipelines for customer research, high-converting ad creative, SEO content clusters, and campaign performance diagnostics.",
      workflows: [
        {
          title: "Brand-Voice System Prompts",
          desc: "Codify tone, positioning, and customer proof points so every AI draft sounds unmistakably like your brand."
        },
        {
          title: "Rapid Ad Hook & Creative Matrices",
          desc: "Generate 20+ structured ad angles mapped to buyer pain points for Meta, Google, and TikTok testing."
        },
        {
          title: "Lifecycle Email & SMS Sequences",
          desc: "Draft segmented welcome, win-back, and product launch campaigns grounded in real customer objections."
        },
        {
          title: "Campaign & Funnel Audit Copilots",
          desc: "Feed anonymized ad export CSVs into AI to spot creative fatigue, CPA spikes, and landing page leaks."
        }
      ],
      kpis: [
        { label: "Creative Output Speed", value: "3× Faster Launches" },
        { label: "Recommended Pace", value: "2 hrs / week" },
        { label: "Technical Level", value: "Zero Coding" },
        { label: "First Quick Win", value: "Same-Day Campaign" }
      ],
      tools: ["Brand Voice Playbooks", "Ad Copy Frameworks", "SEO Topic Clusters", "Analytics Copilots", "Creative Brief AI"]
    },
    online: {
      badge: "Track 03 · E-Commerce & D2C Conversion",
      title: "AI for Online Retailers & E-Commerce Stores",
      description:
        "Boost conversion rates, lift average order value, and automate 24/7 customer support across Shopify, WooCommerce, or marketplace storefronts—without hiring an engineering team.",
      workflows: [
        {
          title: "High-Converting SKU & Category Pages",
          desc: "Transform dry supplier specs into SEO-rich, objection-crushing product descriptions at scale."
        },
        {
          title: "24/7 AI Shopping & Order Concierge",
          desc: "Resolve shipping, sizing, and return questions instantly while recommending complementary bundles."
        },
        {
          title: "Personalized Cart & Browse Recovery",
          desc: "Craft tailored follow-up offers based on cart value, category interest, and first-time vs. repeat status."
        },
        {
          title: "Review Mining for Product & UX Wins",
          desc: "Analyze hundreds of 3-star and 5-star reviews to discover hidden selling points and reduce return rates."
        }
      ],
      kpis: [
        { label: "Target Conversion Lift", value: "+10% to +22%" },
        { label: "Support Automation", value: "Up to 65% Tickets" },
        { label: "Technical Level", value: "Store-Admin Friendly" },
        { label: "First Quick Win", value: "Top 10 SKUs Upgraded" }
      ],
      tools: ["Catalog Enrichment AI", "Support Chatbots", "Review Sentiment Mining", "Retention Flows", "Dynamic Bundling"]
    },
    offline: {
      badge: "Track 04 · Brick-and-Mortar & Local Retail",
      title: "AI for Offline Retailers & Physical Shops",
      description:
        "Bring enterprise-level forecasting and local customer loyalty to your physical store. Reduce dead inventory, schedule staff around real foot-traffic peaks, and turn local browsers into repeat VIP buyers.",
      workflows: [
        {
          title: "POS-Powered Demand & Reorder Forecasting",
          desc: "Analyze past POS exports alongside holidays and local weather to avoid costly stockouts and overbuying."
        },
        {
          title: "Local SEO, Google Business & Review Replies",
          desc: "Dominate 'near me' searches with AI-assisted Google Business updates and warm, timely review responses."
        },
        {
          title: "Slow-Day Foot-Traffic Promotions",
          desc: "Generate hyper-local WhatsApp, SMS, and loyalty offers to drive weekday afternoon walk-ins."
        },
        {
          title: "In-Store Clienteling & Staff Shift Planning",
          desc: "Build product knowledge cheat sheets for associates and match shift rosters to peak checkout hours."
        }
      ],
      kpis: [
        { label: "Dead Stock Reduction", value: "-15% to -25%" },
        { label: "Local Visibility", value: "Higher Maps Ranking" },
        { label: "Technical Level", value: "POS CSV + Phone" },
        { label: "First Quick Win", value: "This Weekend's Promo" }
      ],
      tools: ["POS Trend Prompts", "Local Maps & Review AI", "SMS/WhatsApp VIP Flows", "Shift Optimization", "Visual Promo Flyers"]
    }
  },

  lessons: [
    {
      id: "own-1",
      role: "owner",
      stage: "Stage 1 · Strategy",
      duration: "15 min",
      title: "The 3-Lens AI Opportunity Audit for Business Owners",
      summary: "Identify which repetitive tasks and revenue bottlenecks deserve AI first—without wasting budget on shiny tools.",
      objectives: [
        "Score internal workflows by frequency, hourly cost, and error risk.",
        "Separate high-ROI operational quick wins from risky 'moonshot' projects.",
        "Create a 30-day pilot scorecard with clear before/after metrics."
      ],
      scenario:
        "A 12-person regional distributor wants to adopt AI but feels overwhelmed by 50+ tools. Using the 3-Lens Audit (Time Drain, Margin Impact, Data Readiness), they pinpoint quote preparation and weekly cash-flow summaries as week-one pilots.",
      steps: [
        "List every recurring weekly task taking your team more than 3 hours.",
        "Rate each task from 1–5 on Repetition, Clear Rules, and Revenue/Margin Impact.",
        "Pick the top 2 tasks with zero sensitive-data blockers and run a 14-day measurable pilot."
      ],
      prompt: `Act as an AI Operations Advisor for a small-to-midsize business.
I run a [BUSINESS TYPE] with [TEAM SIZE] employees. Our 5 most time-consuming weekly tasks are:
1. [TASK 1]
2. [TASK 2]
3. [TASK 3]
4. [TASK 4]
5. [TASK 5]

Score each task in a table across: Automation Feasibility (1-5), Weekly Hours Saved, Data Privacy Risk (Low/Med/High), and Recommended First Pilot Step. Highlight the #1 fastest ROI win to start this Monday.`,
      check: {
        question: "Which workflow is the best first AI pilot for a business owner?",
        options: [
          "Rebuilding your entire accounting ERP with custom AI code",
          "A high-frequency, low-risk recurring task taking 5+ hours/week with clear inputs",
          "Replacing customer relationships completely with unmonitored bots"
        ],
        correctIndex: 1,
        explanation: "High-frequency, structured tasks with low risk deliver fast, measurable ROI and build team confidence."
      }
    },
    {
      id: "own-2",
      role: "owner",
      stage: "Stage 2 · Operations",
      duration: "20 min",
      title: "Turn Messy Meetings & Notes Into Standardized SOPs",
      summary: "Build a repeatable AI system that converts founder knowledge into clear checklists and onboarding guides.",
      objectives: [
        "Extract step-by-step Standard Operating Procedures from raw transcripts.",
        "Add quality-control checkpoints and common mistake warnings automatically.",
        "Cut new employee ramp-up time in half."
      ],
      scenario:
        "Every time a key employee leaves, critical vendor ordering and customer escalation steps live only in their head. By recording a 10-minute walkthrough and running a structured SOP prompt, the owner builds a searchable operations manual.",
      steps: [
        "Record a 5–10 minute voice memo explaining how a core process works.",
        "Transcribe it and paste it into the SOP Transformation Prompt below.",
        "Have one team member test the SOP live and refine any unclear step."
      ],
      prompt: `You are an Operations Excellence Consultant. Convert the raw walkthrough notes below into a clean Standard Operating Procedure (SOP).
Include:
1. Purpose & Owner Role
2. Tools/Inputs Needed
3. Numbered Step-by-Step Checklist (action verbs only)
4. Quality Checkpoints (how to verify it was done right)
5. Top 3 Common Mistakes to Avoid

Raw notes: [PASTE TRANSCRIPT OR NOTES]`,
      check: {
        question: "Why should every AI-generated SOP include 'Quality Checkpoints'?",
        options: [
          "To make the document longer for compliance",
          "So staff know exactly what 'done right' looks like without constantly asking the owner",
          "Because AI tools require checkpoints to run"
        ],
        correctIndex: 1,
        explanation: "Clear verification criteria let employees self-check their work, freeing owners from micromanagement."
      }
    },
    {
      id: "own-3",
      role: "owner",
      stage: "Stage 4 · Governance",
      duration: "18 min",
      title: "Safe AI Adoption & Data Privacy Playbook for Teams",
      summary: "Establish simple green/yellow/red data rules so your team adopts AI confidently without leaking sensitive data.",
      objectives: [
        "Create a 1-page Traffic-Light AI Usage Policy for staff.",
        "Learn how to anonymize financial and customer CSVs before analysis.",
        "Configure enterprise/opt-out training settings on major AI tools."
      ],
      scenario:
        "Sales reps start pasting private client phone numbers and contract pricing into free consumer AI accounts. The owner introduces a simple 1-page Traffic-Light Policy and approved workspace settings in one afternoon.",
      steps: [
        "Define Green (public marketing/templates), Yellow (anonymized trends), and Red (PII, passwords, bank info).",
        "Enable 'Do not train on my data' / business plan privacy controls.",
        "Share 3 approved prompt templates so employees use safe defaults."
      ],
      prompt: `Draft a clear, 1-page AI Usage Policy for a [TEAM SIZE]-person [BUSINESS TYPE].
Organize it into:
- GREEN ZONE (Safe to use anytime)
- YELLOW ZONE (Allowed only after removing names, emails, and exact pricing)
- RED ZONE (Strictly prohibited data)
- Human Review Rule (every client-facing output must be verified by a human).
Keep the tone practical, empowering, and jargon-free.`,
      check: {
        question: "What should you do before uploading a customer sales CSV to an AI assistant for trend analysis?",
        options: [
          "Include full credit card numbers and home addresses for accuracy",
          "Strip personally identifiable columns (names, emails, phone numbers) and keep anonymized IDs and metrics",
          "Never analyze sales trends with AI"
        ],
        correctIndex: 1,
        explanation: "Anonymizing PII lets you capture full analytical value while keeping customer privacy strictly protected."
      }
    },
    {
      id: "mkt-1",
      role: "marketer",
      stage: "Stage 1 · Foundations",
      duration: "18 min",
      title: "Build a Brand-Voice System Prompt That Never Sounds Generic",
      summary: "Stop getting robotic AI copy. Capture your brand's tone, vocabulary, proof points, and banned cliches in one reusable brief.",
      objectives: [
        "Extract linguistic patterns from your best-performing past campaigns.",
        "Define 'Say This / Never Say This' guardrails to eliminate AI cliches.",
        "Reuse one master Brand Card across ads, emails, and landing pages."
      ],
      scenario:
        "A marketing manager notices AI-written posts sound vague and full of buzzwords like 'unleash' and 'game-changer'. After building a Brand-Voice Card with 3 sample emails and a banned-word list, engagement rises 42%.",
      steps: [
        "Gather 3 examples of your highest-converting emails, landing pages, or posts.",
        "Run the Voice Extraction Prompt to codify sentence rhythm, proof style, and tone.",
        "Save the output as your permanent 'Brand Voice Header' for all future prompts."
      ],
      prompt: `Analyze the 3 writing samples below and create a reusable "Brand Voice Card" for our marketing team.
Include:
1. Tone Pillars (3 adjectives with concrete examples)
2. Sentence Rhythm & Formatting Rules
3. Customer Proof Style (how we build trust)
4. 10 "Use Often" Brand Phrases vs. 10 "Never Use" Generic AI Cliches

Writing Samples: [PASTE 3 SAMPLES]`,
      check: {
        question: "What is the #1 reason AI marketing copy sounds generic?",
        options: [
          "AI cannot write persuasive copy under any circumstances",
          "The prompt lacks concrete brand voice examples, audience pain points, and formatting guardrails",
          "The prompt was written in lowercase"
        ],
        correctIndex: 1,
        explanation: "Providing real writing samples, specific buyer context, and explicit constraints transforms output quality."
      }
    },
    {
      id: "mkt-2",
      role: "marketer",
      stage: "Stage 3 · Growth",
      duration: "22 min",
      title: "The 15-Minute Multi-Channel Campaign & Ad Testing Matrix",
      summary: "Turn one product offer into a structured matrix of buyer angles, scroll-stopping hooks, and landing page headlines.",
      objectives: [
        "Map 4 distinct buyer motivations (Speed, Savings, Status, Risk Reduction).",
        "Generate 12 testable ad hooks paired with visual creative briefs.",
        "Align ad messaging directly to landing page hero copy to boost ROAS."
      ],
      scenario:
        "Instead of guessing one ad headline per week, a growth marketer builds a 4×3 Angle Matrix with AI, tests 6 variations with small budgets, and lowers cost-per-lead by 28%.",
      steps: [
        "Define the single offer, target persona, and #1 buyer objection.",
        "Generate 4 distinct psychological angles with 3 hooks each.",
        "Pair the top 4 hooks with matching landing page subheadlines for message match."
      ],
      prompt: `Act as a Performance Marketing Director.
Offer: [PRODUCT OR SERVICE]
Target Audience: [TARGET BUYER]
Top Objection: [MAIN REASON THEY HESITATE]

Create a 4x3 Ad Testing Matrix in a table with columns:
- Buyer Angle (Pain Relief, Time Saved, Social Proof, Risk Reversal)
- 3 Scroll-Stopping Opening Hooks (max 12 words each)
- Primary Body Copy (under 60 words)
- Matching Visual Concept for a short video or static image.`,
      check: {
        question: "Why should ad hooks be matched closely to landing page headlines?",
        options: [
          "To maintain message match so visitors immediately see they landed in the right place",
          "Because ad networks forbid different fonts",
          "It lowers website loading speed"
        ],
        correctIndex: 0,
        explanation: "Strong message match reduces bounce rate and directly improves conversion rate and ad quality scores."
      }
    },
    {
      id: "mkt-3",
      role: "marketer",
      stage: "Stage 3 · Analytics",
      duration: "16 min",
      title: "AI-Assisted Funnel & Campaign Performance Diagnostics",
      summary: "Spot ad fatigue, audience saturation, and drop-off leaks in minutes using structured AI data analysis.",
      objectives: [
        "Format campaign metrics (CTR, CPC, CVR, CPA, ROAS) for accurate AI diagnosis.",
        "Distinguish creative fatigue from landing page conversion issues.",
        "Generate prioritized A/B test hypotheses for next week's sprint."
      ],
      scenario:
        "A marketer sees ROAS drop 22% over 14 days. By pasting anonymized campaign metrics into a diagnostic prompt, they immediately isolate high CTR + falling checkout CVR as a landing-page offer mismatch rather than bad ads.",
      steps: [
        "Export last 30 days of channel KPIs (Impressions, CTR, CPC, Landing Page CVR, CPA).",
        "Run the Funnel Diagnostic Prompt to locate the exact bottleneck stage.",
        "Launch the #1 ranked fix first and measure 7-day lift."
      ],
      prompt: `Act as a Conversion Rate Optimization (CRO) Analyst. Review our last 14 days vs. prior 14 days campaign metrics below:
[PASTE ANONYMIZED METRICS TABLE]

1. Identify the exact funnel stage where performance dropped (Ad Hook, Click Intent, Landing Page, or Checkout).
2. Explain the 2 most likely root causes.
3. Propose 3 prioritized experiments ranked by Impact vs. Effort, including the exact success metric for each.`,
      check: {
        question: "If Ad CTR is high (3.2%) but Landing Page Conversion Rate dropped sharply, where is the primary bottleneck?",
        options: [
          "The ad isn't getting noticed",
          "Post-click experience: landing page clarity, offer alignment, trust, or checkout friction",
          "Not enough social media hashtags"
        ],
        correctIndex: 1,
        explanation: "High CTR proves the ad attracts clicks; low post-click conversion signals an issue on the landing page or offer."
      }
    },
    {
      id: "onl-1",
      role: "online",
      stage: "Stage 2 · Merchandising",
      duration: "20 min",
      title: "Upgrade Product Pages at Scale for Conversion & SEO",
      summary: "Turn plain vendor specs into persuasive, scannable product pages that answer buyer doubts and rank on search.",
      objectives: [
        "Convert technical product features into concrete customer benefits.",
        "Embed high-intent FAQ bullets directly on the product page.",
        "Maintain consistent structure across 50 to 500+ SKUs."
      ],
      scenario:
        "An online skincare and wellness store had manufacturer copy that failed to explain who each product was for. Upgrading their top 25 SKUs with benefit-led bullets and 'Best For / Not For' callouts boosted add-to-cart rate by 19%.",
      steps: [
        "Collect raw product specs plus the top 5 questions customers ask before buying.",
        "Use the Conversion PDP Prompt to generate headline, benefit bullets, and SEO meta tags.",
        "Roll out on your top 10 highest-traffic products first and compare 14-day conversion."
      ],
      prompt: `Act as an E-Commerce Conversion Copywriter. Rewrite this product listing to maximize Add-to-Cart rate and organic search visibility.
Product Name & Specs: [PASTE SPECS]
Target Buyer: [IDEAL CUSTOMER]
Common Customer Doubts: [E.G., SIZING, DURABILITY, SHIPPING]

Output:
1. Benefit-Driven Subheadline
2. 5 Scannable Feature -> Benefit Bullet Points
3. "Perfect For / How To Use" Mini-Section
4. 3 Pre-Purchase Objection FAQs
5. SEO Title Tag (max 60 chars) & Meta Description (max 155 chars).`,
      check: {
        question: "Which SKU set should an online retailer optimize first with AI?",
        options: [
          "Out-of-stock archived products from two years ago",
          "High-traffic products with below-average conversion rates (highest immediate revenue leverage)",
          "Only the cheapest accessory item"
        ],
        correctIndex: 1,
        explanation: "Improving conversion on already high-traffic pages yields the fastest measurable revenue increase."
      }
    },
    {
      id: "onl-2",
      role: "online",
      stage: "Stage 3 · Retention",
      duration: "18 min",
      title: "Customer Review Mining to Cut Returns & Lift AOV",
      summary: "Extract gold from hundreds of customer reviews to improve product messaging, build smart bundles, and prevent avoidable returns.",
      objectives: [
        "Cluster 1–3 star reviews to pinpoint top causes of returns or disappointment.",
        "Extract exact customer phrases from 5-star reviews for ad headlines.",
        "Identify natural cross-sell bundles mentioned by real buyers."
      ],
      scenario:
        "An online apparel brand fed 250 anonymized reviews into AI and discovered 38% of returns stemmed from one jacket running slim in the shoulders. Adding a bold fit guidance callout cut returns by 27% in one month.",
      steps: [
        "Export 50–300 recent product reviews (strip reviewer names/emails).",
        "Run the Review Intelligence Prompt to extract recurring praise and return triggers.",
        "Update product pages, sizing guides, and bundle offers based on the findings."
      ],
      prompt: `Act as an E-Commerce Merchandising Analyst. Analyze these anonymized customer reviews:
[PASTE REVIEWS]

Provide:
1. Top 5 "Voice of Customer" phrases buyers love (verbatim quotes for ads).
2. Top 3 Friction Points causing 1-3 star ratings or returns, plus exact PDP copy fixes.
3. 3 Product Bundle or Cross-Sell ideas implied by how customers use the item.`,
      check: {
        question: "How can analyzing 1-to-3-star reviews directly increase net profit?",
        options: [
          "By deleting all negative reviews automatically",
          "By fixing unclear sizing, usage, or expectation gaps on the product page to reduce costly returns",
          "By raising shipping fees"
        ],
        correctIndex: 1,
        explanation: "Preventing avoidable returns saves shipping, restocking, and refund costs—directly lifting net margin."
      }
    },
    {
      id: "onl-3",
      role: "online",
      stage: "Stage 4 · Automation",
      duration: "22 min",
      title: "24/7 AI Store Concierge & Abandoned Cart Recovery",
      summary: "Design a helpful, policy-accurate AI support knowledge base and personalized cart recovery flows that feel human.",
      objectives: [
        "Structure shipping, warranty, and return policies so AI chat never hallucinates.",
        "Create escalation triggers for complex or VIP customer issues.",
        "Build a 3-touch abandoned cart sequence tailored to buyer hesitation."
      ],
      scenario:
        "An online electronics accessory store answered the same 40 compatibility and shipping questions daily. Structuring a clean AI Knowledge Base resolved 62% of pre-sale chats automatically and increased chat-assisted orders.",
      steps: [
        "Compile your top 20 pre-sale and post-order FAQs with strict policy boundaries.",
        "Define clear 'Always Escalate to Human' rules (damaged items, refunds >$100, upset tone).",
        "Pair with a 3-email abandoned cart flow (Reminder -> Social Proof -> Incentive)."
      ],
      prompt: `Act as an E-Commerce CX Architect. Build a 3-part Abandoned Cart Email Sequence for [STORE TYPE] selling [PRODUCT CATEGORY] (avg. order value $[AOV]).
- Email 1 (2 hours): Helpful reminder + quick answers to top 2 doubts (no discount).
- Email 2 (24 hours): Customer proof + side-by-side benefit highlight.
- Email 3 (48 hours): Urgency or gentle incentive + clear support invite.
Also write 5 strict "Guardrail Rules" for our AI chat assistant so it never invents discounts or wrong shipping dates.`,
      check: {
        question: "Why should Email 1 of an abandoned cart flow usually avoid offering an immediate discount?",
        options: [
          "Because many shoppers simply got distracted and will buy at full margin with a helpful reminder",
          "Because email tools block discount codes in the first 24 hours",
          "Because customers dislike reminders"
        ],
        correctIndex: 0,
        explanation: "Leading immediately with discounts trains buyers to abandon carts and erodes profit margin unnecessarily."
      }
    },
    {
      id: "off-1",
      role: "offline",
      stage: "Stage 2 · Inventory",
      duration: "20 min",
      title: "POS Sales Trend Analysis & Smart Reorder Forecasting",
      summary: "Use your existing POS exports with AI to spot fast-movers, flag slow dead stock early, and plan seasonal reorders.",
      objectives: [
        "Prepare clean monthly SKU sales CSVs from any retail POS (Square, Shopify POS, Lightspeed, Excel).",
        "Classify products into Stars, Steady Sellers, and Cash-Trapping Slow Movers.",
        "Build a 60-day reorder and markdown calendar ahead of seasonal shifts."
      ],
      scenario:
        "A neighborhood home-decor and gift shop tied up $18,000 in slow-moving seasonal items every winter. Running a monthly POS ABC analysis with AI helped them rebalance open-to-buy budgets and free up 22% more cash flow.",
      steps: [
        "Export last 90 days of POS sales by SKU (Units Sold, Gross Margin %, Current Stock on Hand).",
        "Paste anonymized SKU data into the Retail Inventory Prompt.",
        "Act on the top 10 'Reorder Now' items and bundle the top 10 'Slow Movers'."
      ],
      prompt: `Act as a Retail Merchandise Planner for a physical [STORE TYPE]. Review this anonymized 90-day POS inventory summary (SKU, Category, Units Sold, Margin %, Stock on Hand):
[PASTE POS SUMMARY]

1. Group SKUs into: (A) Reorder Urgently (risk of stockout), (B) Healthy Core, and (C) Slow Movers tying up cash.
2. Suggest 3 creative in-store bundle or checkout-counter pairings to clear Slow Movers without steep margin-killing discounts.
3. List 3 local calendar/weather triggers we should plan inventory for next month.`,
      check: {
        question: "How does AI help an offline shop clear slow-moving inventory while protecting margin?",
        options: [
          "By immediately slashing everything 70% off on day one",
          "By identifying slow SKUs early and pairing them into high-perceived-value bundles with fast-moving favorites",
          "By hiding them in the back storeroom"
        ],
        correctIndex: 1,
        explanation: "Early detection enables smart bundling and display placement before deep clearance markdowns are needed."
      }
    },
    {
      id: "off-2",
      role: "offline",
      stage: "Stage 3 · Local Growth",
      duration: "16 min",
      title: "Dominate Local Search, Google Maps & Foot-Traffic Promos",
      summary: "Attract nearby shoppers actively searching on Google Maps and turn quiet weekday hours into predictable store revenue.",
      objectives: [
        "Optimize your Google Business Profile posts, Q&A, and local keywords weekly.",
        "Respond warmly to every customer review in 2 minutes using tailored AI drafts.",
        "Design neighborhood-specific offers for slow weekday afternoons."
      ],
      scenario:
        "An independent optical boutique struggled with empty Tuesday and Wednesday afternoons. Using AI to publish weekly local Google Business posts and a 'Midweek Frame Styling VIP Pass' via WhatsApp increased weekday foot traffic by 31%.",
      steps: [
        "Audit your Google Business Profile categories, photos, and unanswered customer questions.",
        "Generate 4 weekly local posts tied to neighborhood events, seasons, and in-stock arrivals.",
        "Create a repeatable VIP SMS/WhatsApp campaign for your slowest two store days."
      ],
      prompt: `Act as a Local Retail Marketing Strategist.
Shop: [STORE TYPE] located in [NEIGHBORHOOD / CITY]
Slowest Store Hours: [E.G., TUE-THU 1PM-5PM]
Ideal Walk-In Customer: [LOCAL DEMOGRAPHIC]

Create:
1. 4 Google Business Profile weekly posts using natural local search phrases.
2. A 2-message WhatsApp/SMS VIP invitation designed to drive walk-ins during our slow hours.
3. 3 warm, authentic response templates for 5-star and 3-star Google Reviews.`,
      check: {
        question: "Why are consistent Google Business Profile updates and review replies so valuable for offline retailers?",
        options: [
          "They signal active local relevance to Maps searchers who already have high immediate buying intent",
          "They replace having a physical storefront",
          "They are only useful for software companies"
        ],
        correctIndex: 0,
        explanation: "Shoppers searching 'near me' on Google Maps often visit a store the same day—making local visibility high-intent."
      }
    },
    {
      id: "off-3",
      role: "offline",
      stage: "Stage 4 · Store Ops",
      duration: "18 min",
      title: "In-Store Clienteling, Staff Training & Peak Shift Planning",
      summary: "Empower sales associates with instant product comparison cheat sheets and align staff rosters to real hourly checkout demand.",
      objectives: [
        "Match hourly POS transaction patterns to smarter staff scheduling.",
        "Generate 1-page product pitch & upsell cheat sheets for new store associates.",
        "Bridge offline visits with online repeat purchases using simple QR loyalty follow-ups."
      ],
      scenario:
        "A 2-store specialty pet retailer noticed new weekend staff struggled to recommend nutrition upgrades. Giving associates 1-page AI-generated 'Customer Question -> Best Match' cards lifted average basket size by 14%.",
      steps: [
        "Export hourly POS traffic by day-of-week to visualize true peak and lull windows.",
        "Build 1-page 'Top 10 Customer Questions & Recommended Add-Ons' cards for staff.",
        "Place a QR code at checkout linking to a care guide or VIP restock reminder."
      ],
      prompt: `Act as a Retail Store Operations Coach for a physical [STORE TYPE].
Our top 3 product categories are: [CATEGORY 1], [CATEGORY 2], [CATEGORY 3].

Create a 1-page "Sales Associate Pocket Cheat Sheet" with:
1. 5 Friendly Opening Questions (better than "Can I help you?")
2. Quick "If Customer Wants X -> Recommend Y + Natural Add-On Z" table
3. A 30-second checkout script inviting buyers to join our VIP restock/WhatsApp list.`,
      check: {
        question: "What is the biggest benefit of pairing AI-created associate cheat sheets with hourly POS traffic analysis?",
        options: [
          "You schedule the right team coverage at peak hours AND equip every associate to increase average basket size",
          "You never need to train staff in person",
          "It eliminates the need for a point-of-sale system"
        ],
        correctIndex: 0,
        explanation: "Aligning staffing with demand cuts wasted payroll while better product guidance boosts conversion and basket size."
      }
    }
  ],

  calculatorPlans: {
    owner: {
      title: "30-Day Quick-Win Plan for Business Owners",
      steps: [
        "Week 1: Automate your Monday KPI & cash-flow summary from spreadsheet exports.",
        "Week 2: Turn your 3 most repeated internal processes into AI-drafted SOP checklists.",
        "Week 3–4: Roll out a 1-page safe AI policy and shared team prompt library."
      ]
    },
    marketer: {
      title: "30-Day Quick-Win Plan for Marketers",
      steps: [
        "Week 1: Build your master Brand-Voice System Prompt from top past campaigns.",
        "Week 2: Launch a 12-hook ad creative matrix to cut creative production time by 60%.",
        "Week 3–4: Run weekly AI funnel diagnostics to spot CPA leaks and scale winning angles."
      ]
    },
    online: {
      title: "30-Day Quick-Win Plan for Online Retailers",
      steps: [
        "Week 1: Rewrite your top 15 highest-traffic product pages for buyer objections & SEO.",
        "Week 2: Mine 100+ customer reviews to fix return triggers and launch 3 smart bundles.",
        "Week 3–4: Deploy a policy-safe FAQ concierge + 3-part abandoned cart recovery flow."
      ]
    },
    offline: {
      title: "30-Day Quick-Win Plan for Offline Retailers",
      steps: [
        "Week 1: Run a 90-day POS inventory ABC check to spot urgent reorders and slow stock.",
        "Week 2: Refresh Google Business posts and launch a slow-day VIP WhatsApp/SMS offer.",
        "Week 3–4: Equip store staff with 1-page product recommendation cards to lift basket size."
      ]
    }
  },

  promptLab: {
    owner: [
      {
        id: "owner-kpi",
        label: "Weekly Executive KPI & Profit Digest",
        defaults: {
          business: "Regional B2B commercial cleaning & facility company (18 staff)",
          audience: "Property managers and mid-size office buildings",
          goal: "Spot margin leaks early and save 6 hours of weekly reporting"
        },
        buildPrompt: (b, a, g) => `Act as a Fractional CFO & Operations Advisor for a ${b}.
Our core customers are: ${a}.
Our primary objective: ${g}.

Using the weekly metrics I paste below, produce a 1-page Monday Executive Briefing with:
1. Top 3 Performance Wins (with % change vs. prior week)
2. Top 3 Warning Flags (margin compression, overdue invoices, or capacity bottlenecks)
3. Exact 3 Decisions I should make before Tuesday noon, ranked by cash-flow impact
4. A concise 4-bullet update I can share directly with my team leads.

Keep the tone sharp, numbers-first, and free of corporate fluff.`,
        sample: `<p><strong>Monday Executive Briefing — Snapshot</strong></p>
<ul>
  <li><strong>Margin Alert:</strong> Overtime labor rose 14% on Evening Route B due to under-scoped move-out jobs—adjusting quote buffers recovers ~$1,850/month.</li>
  <li><strong>Cash-Flow Action:</strong> 3 commercial accounts are 18+ days past Net-30 ($14,200 total); automated polite reminder draft attached.</li>
  <li><strong>Quick Win:</strong> Client retention sits at 96%—trigger quarterly review upsell for window &amp; carpet add-ons across top 10 accounts.</li>
</ul>`
      },
      {
        id: "owner-sop",
        label: "Turn Founder Knowledge Into a Team SOP",
        defaults: {
          business: "Boutique digital agency & consulting studio",
          audience: "New account managers onboarding client projects",
          goal: "Cut onboarding mistakes by 80% and delegate without micromanaging"
        },
        buildPrompt: (b, a, g) => `Act as an Operations Systems Architect for a ${b}.
Target reader of this SOP: ${a}.
Operational goal: ${g}.

Build a complete, ready-to-use Standard Operating Procedure including:
- Trigger Event (when this checklist begins)
- Step-by-step numbered workflow (max 10 crisp steps)
- "Definition of Done" quality verification checklist
- Escalation rules (when to ask the owner vs. decide independently)
- A 3-line client welcome message template ready to copy.`,
        sample: `<p><strong>SOP: New Client Kickoff (Zero-Dropoff Standard)</strong></p>
<ul>
  <li><strong>Step 1–3:</strong> Verify signed scope, create shared project folder, schedule 30-min kickoff within 24 hours.</li>
  <li><strong>Quality Gate:</strong> Confirm KPI targets and approval owner are documented in writing before creative starts.</li>
  <li><strong>Escalation Rule:</strong> Account manager resolves timeline shifts under 3 days independently; scope additions escalate to founder with pre-filled change order.</li>
</ul>`
      }
    ],
    marketer: [
      {
        id: "mkt-campaign",
        label: "Multi-Channel Ad Hook & Campaign Brief",
        defaults: {
          business: "Subscription ergonomic home-office furniture brand",
          audience: "Hybrid professionals and small studio founders aged 28–48",
          goal: "Lower Meta CPA by 20% with fresh angle-driven creative tests"
        },
        buildPrompt: (b, a, g) => `Act as a Senior Performance Marketer & Creative Strategist for a ${b}.
Target buyer: ${a}.
Campaign KPI goal: ${g}.

Build a structured Campaign Testing Blueprint:
1. 4 Distinct Psychological Angles (Pain Relief, Productivity ROI, Aesthetic Upgrade, Risk-Free Trial)
2. 3 Scroll-Stopping Ad Hooks per angle (under 12 words each)
3. Primary Ad Copy (under 65 words) + Call-to-Action for the top 2 angles
4. Matching Landing Page Hero Headline to guarantee 100% message match.
Avoid generic buzzwords ("unlock", "revolutionary", "elevate").`,
        sample: `<p><strong>Angle 1 — Pain Relief (Top Test Candidate)</strong></p>
<ul>
  <li><strong>Hook A:</strong> "Your 3 PM back ache isn't your workload—it's your chair."</li>
  <li><strong>Hook B:</strong> "We asked 400 remote workers why they ditched 'gaming' chairs."</li>
  <li><strong>Matching Hero Headline:</strong> "Built for 8-Hour Deep Work—Without the 3 PM Back Stiffness. Try Risk-Free for 30 Days."</li>
</ul>`
      },
      {
        id: "mkt-email",
        label: "5-Part Customer Nurture & Conversion Sequence",
        defaults: {
          business: "B2B SaaS workflow tool for service teams",
          audience: "Operations managers who downloaded our free ROI checklist",
          goal: "Convert 15% more free leads into booked product demos"
        },
        buildPrompt: (b, a, g) => `Act as a Lifecycle Email Strategist for a ${b}.
Audience segment: ${a}.
Conversion objective: ${g}.

Outline a 5-email nurture sequence over 12 days in a clean table:
- Day & Subject Line (2 A/B test options each)
- Core Educational Insight (give real value first)
- Specific Objection Handled (time, budget, team buy-in)
- Soft vs. Direct Call-to-Action.
Then write Email #1 and Email #3 in full, under 160 words each.`,
        sample: `<p><strong>Email #1 (Day 0) — Subject A:</strong> "Your ROI checklist + the 1 hidden time leak"</p>
<ul>
  <li><strong>Structure:</strong> Delivers asset immediately -> highlights #1 mistake teams make in week one -> invites a quick 1-word reply to tailor next tip.</li>
  <li><strong>Email #3 (Day 5):</strong> Shares a 3-bullet customer before/after case study proving payback in under 14 days, followed by a low-friction 15-min walkthrough link.</li>
</ul>`
      }
    ],
    online: [
      {
        id: "onl-pdp",
        label: "High-Converting Product Page & Objection FAQ",
        defaults: {
          business: "D2C breathable merino travel sneaker store",
          audience: "Frequent travelers and daily city commuters",
          goal: "Increase product page Add-to-Cart rate and reduce sizing returns"
        },
        buildPrompt: (b, a, g) => `Act as an E-Commerce Conversion Specialist for a ${b}.
Ideal shopper: ${a}.
Commercial goal: ${g}.

Create a high-converting Product Detail Page (PDP) blueprint:
1. Benefit-led Hero Subheadline (max 18 words)
2. 5 Scannable Feature -> Real-Life Benefit Bullets
3. Fit, Care & "Best For" Clarity Box (designed to prevent returns)
4. 4 Pre-Purchase Objection FAQs (sizing, washing, shipping, returns)
5. 2 Natural Cross-Sell Bundle Ideas for the cart drawer.`,
        sample: `<p><strong>PDP Upgrade Preview</strong></p>
<ul>
  <li><strong>Hero Subheadline:</strong> "12-hour airport-to-dinner comfort—machine-washable merino that packs flat and never traps odor."</li>
  <li><strong>Fit Clarity Callout:</strong> "True to size for standard feet; between half sizes or prefer thick socks? Size up for an instant glove-like fit."</li>
  <li><strong>Cart Bundle Idea:</strong> Pair with Cedar Travel Shoe Trees + No-Show Merino Socks (+18% AOV bundle).</li>
</ul>`
      },
      {
        id: "onl-cart",
        label: "3-Step Abandoned Cart & Retention Flow",
        defaults: {
          business: "Online specialty matcha & ceramic teaware brand",
          audience: "First-time health-conscious shoppers who abandoned $65+ carts",
          goal: "Recover 14%+ of abandoned carts without eroding brand margin"
        },
        buildPrompt: (b, a, g) => `Act as an E-Commerce Retention Marketer for a ${b}.
Segment: ${a}.
Goal: ${g}.

Write a 3-touch Abandoned Cart Recovery flow:
- Touch 1 (2 hours): Helpful reminder addressing top quality/preparation question (0% discount).
- Touch 2 (24 hours): 5-star customer social proof + 60-second usage confidence tip.
- Touch 3 (48 hours): Value-add incentive (e.g., free mini bamboo whisk or free shipping threshold) instead of heavy percentage discounting.
Include Subject Line, Preview Text, and concise body copy for each.`,
        sample: `<p><strong>Touch 1 (2 hrs) — Margin-Safe Recovery</strong></p>
<ul>
  <li><strong>Subject:</strong> "Still deciding on your morning ritual?"</li>
  <li><strong>Angle:</strong> Reassures first-time buyers with a 30-second whisking guide and freshness harvest date—recovering distracted shoppers at full price.</li>
  <li><strong>Touch 3 Value-Add:</strong> Offers a complimentary pocket scoop ($12 perceived value, $1.40 COGS) instead of a 20% sitewide margin cut.</li>
</ul>`
      }
    ],
    offline: [
      {
        id: "off-promo",
        label: "Slow-Day Local Foot-Traffic & VIP Campaign",
        defaults: {
          business: "Neighborhood artisan bakery & specialty coffee shop",
          audience: "Local remote workers and parents within a 2-mile radius",
          goal: "Lift Tuesday–Thursday 2 PM–5 PM walk-in sales by 25%"
        },
        buildPrompt: (b, a, g) => `Act as a Brick-and-Mortar Retail Growth Advisor for a ${b}.
Local audience: ${a}.
Store performance goal: ${g}.

Create a complete 2-week Local Foot-Traffic Campaign:
1. One high-margin "Afternoon Anchor Offer" that increases average ticket without cheapening the brand
2. A Google Business Profile post optimized for local "near me" searches
3. A warm WhatsApp/SMS message for existing VIP loyalty customers
4. A 10-second cashier script + chalkboard sidewalk sign copy.`,
        sample: `<p><strong>"Midweek Recharge Pairing" — Tue–Thu 2–5 PM</strong></p>
<ul>
  <li><strong>Sidewalk Board:</strong> "Beat the 3 PM Slump · Fresh Iced Latte + Warm Almond Croissant Pairing ($9.50) · Free Wi-Fi Inside."</li>
  <li><strong>WhatsApp VIP Text:</strong> "Hi [Name]! Quiet afternoon perk for our regulars—show this message Tue–Thu between 2–5 PM for a complimentary pastry upgrade with any specialty drink."</li>
  <li><strong>Expected Impact:</strong> Drives repeat midweek footfall while clearing fresh same-day bakes before closing.</li>
</ul>`
      },
      {
        id: "off-inventory",
        label: "POS Inventory & Seasonal Bundle Planner",
        defaults: {
          business: "Independent 2-location boutique apparel & gift store",
          audience: "Weekend local shoppers and gift buyers aged 30–60",
          goal: "Cut slow-moving seasonal inventory by 20% while protecting margins"
        },
        buildPrompt: (b, a, g) => `Act as a Retail Inventory & Merchandising Planner for a ${b}.
Walk-in shopper profile: ${a}.
Merchandising goal: ${g}.

Build a practical monthly Inventory Action Plan:
1. Exact 5 POS columns to export each month (kept simple for Excel/Square/Shopify POS)
2. Decision rules for flagging "Reorder Now" vs. "Slow Mover Watchlist"
3. 4 Creative In-Store Gift Bundles & Front-Table Display ideas to move slower accessories alongside bestsellers
4. A 3-bullet weekly huddle briefing for store associates so everyone pushes the featured bundles naturally.`,
        sample: `<p><strong>Smart Merchandising Without Margin-Killing Sales</strong></p>
<ul>
  <li><strong>POS Watch Rule:</strong> Any seasonal SKU with &gt;45 days of stock on hand and &lt;15% sell-through moves to the front "Ready-to-Gift" table immediately.</li>
  <li><strong>Bundle Strategy:</strong> Pair a slow-moving linen scarf with our #1 bestselling hand cream in a ribbon gift bag—increases perceived value and clears stock at 85% full margin.</li>
</ul>`
      }
    ]
  },

  quiz: [
    {
      question: "1. Which best describes your primary role today?",
      options: [
        { label: "Business Owner / Founder managing operations & growth", role: "owner", points: 1 },
        { label: "Marketer / Growth Lead running campaigns & content", role: "marketer", points: 1 },
        { label: "Online Retailer / E-Commerce store operator", role: "online", points: 1 },
        { label: "Offline Retailer / Physical store or local shop operator", role: "offline", points: 1 }
      ]
    },
    {
      question: "2. How is your business currently using AI?",
      options: [
        { label: "Barely started—we experiment occasionally with random questions", points: 1 },
        { label: "Individual use—some drafts or ideas, but nothing repeatable", points: 2 },
        { label: "Team workflows—we have a few saved prompts and weekly automations", points: 3 },
        { label: "Scaled—AI is built into SOPs, analytics, and customer touchpoints", points: 4 }
      ]
    },
    {
      question: "3. Where do you feel the biggest weekly performance bottleneck?",
      options: [
        { label: "Too many hours lost to admin, reporting, and repetitive writing", points: 2 },
        { label: "Creating consistent marketing campaigns and converting traffic", points: 2 },
        { label: "Product listings, customer inquiries, or repeat-purchase retention", points: 3 },
        { label: "Inventory planning, local foot traffic, or training store staff", points: 3 }
      ]
    },
    {
      question: "4. What is your biggest hurdle to adopting AI faster?",
      options: [
        { label: "Not knowing which practical use cases actually deliver ROI", points: 1 },
        { label: "AI outputs feel too generic for our brand and customers", points: 2 },
        { label: "Unsure how to keep customer/financial data safe while scaling", points: 3 },
        { label: "Ready to scale—just need structured playbooks for my team", points: 4 }
      ]
    }
  ],

  faqs: [
    {
      q: "Do I need any coding, math, or technical background to learn AI for Business?",
      a: "Not at all. Every track and lesson is 100% no-code and written in plain commercial language. If you can write an email, manage a store dashboard, or export a basic spreadsheet, you can deploy every playbook in this academy."
    },
    {
      q: "Does this really work for offline / brick-and-mortar retail stores?",
      a: "Yes—physical retailers are one of our four core tracks. You'll learn how to use simple POS CSV exports for smarter reorder planning, win more 'near me' Google Maps shoppers, run slow-day WhatsApp/SMS VIP promos, and create instant sales cheat sheets for store associates."
    },
    {
      q: "How much time do I need each week to see real business results?",
      a: "Just 2 to 3 hours per week. Each mini-lesson takes 15–22 minutes and ends with a copy-ready prompt or checklist you can apply to your real business the very same afternoon."
    },
    {
      q: "Which AI tools are covered—and do I need expensive enterprise software?",
      a: "Our frameworks are tool-agnostic and work with everyday AI assistants (such as Gemini, ChatGPT, or Claude) alongside standard business tools like Google Sheets, Excel, Shopify, Square, and Meta/Google Ads. You do not need expensive custom software to capture the first 80% of ROI."
    },
    {
      q: "Is my company or customer data safe when using AI?",
      a: "Data safety is built into our curriculum. Lesson 3 of the Business Owner track teaches a simple Green/Yellow/Red Traffic-Light policy, how to anonymize sales exports before analysis, and how to turn off model training on business workspaces."
    }
  ]
};
