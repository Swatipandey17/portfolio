export const EMAIL = 'swatipandey170@gmail.com';

export const PROOF_POINTS = [
  {
    metric: 'Enterprise OMS Launch',
    role: 'End-to-End Delivery · 13-person team',
    label: 'Led product coordination, PRDs, SOWs, RICE prioritisation, and sprint delivery for a US retail client.',
  },
  {
    metric: '3 hrs → 15 min',
    role: 'Product Initiative · Store Launcher',
    label: 'Automated repetitive store data setup by framing the workflow, user pain, and product requirements.',
  },
  {
    metric: '4 days → 30 min',
    role: 'End-to-End Owner · OMS-Test',
    label: 'Defined validation requirements and delivered service + SQL checks across the OFBiz-to-Moqui migration.',
  },
];

export const AYURVEDA_PROJECT = {
  title: 'Ayurveda Consultation Platform',
  subtitle: '0-to-1 Product Development | AI-Assisted Development',
  liveUrl: 'https://rajnishayurveda.care0.workers.dev',
  githubUrl: 'https://github.com/Swatipandey17/ayurveda-consult',
  guidePdf: 'Ayurveda_Consultation_Guide.pdf',
  situation:
    'Traditional Ayurveda consultations relied on manual phone and WhatsApp coordination, while English-heavy interfaces, mandatory app installs, and multi-step forms excluded elderly (70+) patients and semi-urban families.',
  task:
    'Design and ship a zero-commission, browser-first digital clinic connecting patients directly with Dr. Rajnish Pandey via chat (₹100), voice (₹100), and video (₹150) with minimal booking friction.',
  actions: [
    'Built an end-to-end consultation platform with zero-login browsing, 2-step booking (name only; age removed, phone optional), and family proxy booking for parents.',
    'Integrated a 1-click Hindi/English toggle and a Hindi-to-English Voice Assistant (आवाज़ सहायक) with adjustable speech speed for elderly and non-typing users.',
    'Designed a privacy-first UPI QR payment workflow with screenshot upload and a transparent 15-minute manual verification SLA—eliminating card/netbanking failures and keeping the doctor’s personal phone/UPI private.',
    'Prioritised core MVP workflows (auto-opening consultation rooms 15 mins prior, doctor slot blocking, unread alerts, and digital prescriptions) over complex EHR integrations to accelerate launch.',
  ],
  result:
    'Delivered a live, accessible 0-to-1 consultation platform focused on elderly accessibility, transparent low-cost pricing, privacy protection, and a streamlined patient–doctor workflow.',
  decisions: [
    {
      label: 'Why browser-first instead of a mobile app?',
      detail: 'Eliminates install drop-off for elderly patients and enables instant sharing across family WhatsApp links.',
    },
    {
      label: 'Why QR + 15-min manual verification over a payment gateway?',
      detail: 'Avoids gateway failures and MDR fees on ₹100–₹150 tickets while keeping trust high via explicit status tracking.',
    },
    {
      label: 'What I would measure post-launch',
      detail: 'Booking conversion, payment verification SLA (<15m), appointment completion rate, and repeat consultation rate.',
    },
  ],
};

export const WORK_ITEMS = [
  {
    tag: 'US-based enterprise retail client',
    title: 'Enterprise OMS implementation',
    summary:
      'Led product-side coordination of an order management implementation, working across order, inventory and fulfilment workflows.',
    did: 'Wrote SOWs and PRDs; ran client discussions twice a week; coordinated a 13-person cross-functional team; prioritised with RICE and planned sprints.',
    outcome: 'Requirements reached engineering clearly, with blockers tracked openly.',
    roles: ['apm', 'po'],
  },
  {
    tag: 'Migration (Ofbiz → Moqui)',
    title: 'OMS test and validation framework',
    summary:
      'Order-flow functionality was moving platforms and needed fast, reliable verification.',
    did: 'Owned and delivered a framework of services, API/GraphQL checks (Postman, Playwright), and SQL checks covering Shopify–OMS data mapping, order reconciliation and data consistency.',
    outcome: 'Verification dropped from about 4 days to 30 minutes.',
    roles: ['po', 'pa'],
    caseStudyHref: '#oms-test',
  },
  {
    tag: 'Operations',
    title: 'AI-flagged CSV import issues',
    summary: 'Import problems, such as an order referencing a missing product, took ages to find by hand.',
    did: 'Shipped an AI feature that flags these issues during import.',
    outcome: 'About 30 minutes of checking became one click, around 10 seconds.',
    roles: ['apm', 'pa'],
  },
  {
    tag: 'Analytics',
    title: 'Operational dashboards and Superset MCP',
    summary: 'Teams needed visibility into exceptions, such as orders packed but unshipped for days.',
    did: 'Built about 20 dashboards on Apache Superset and Tathya, created OLAP reports with Apache NiFi, and used Superset MCP to bulk-update queries, roles and alerts.',
    outcome: '1–2 days of manual updates done in about 10 minutes.',
    roles: ['pa'],
  },
  {
    tag: 'Internal tooling',
    title: 'User provisioning automation',
    summary: 'Creating and removing users across every app and LDAP was slow and repetitive.',
    did: 'Wrote a Python script to automate user creation and deletion across all apps and LDAP.',
    outcome: 'Creating 10 users went from about 1 hour to 1 minute.',
    roles: ['apm', 'pa'],
  },
  {
    tag: 'Checkout',
    title: 'Shipment cost and method editing',
    summary: 'Teams needed to change shipment cost and method from the UI at checkout.',
    did: 'Designed it in Figma, aligned requirements with engineers and frontend developers, and took it to production.',
    outcome: 'Shipped to production.',
    roles: ['apm', 'po'],
  },
  {
    tag: 'Peak season',
    title: 'Black Friday and Cyber Monday readiness',
    summary: 'Peak traffic put infrastructure and inventory accuracy at risk.',
    did: 'Coordinated clients and stakeholders on scaling, read-replica capacity, traffic readiness and real-time inventory visibility at checkout.',
    outcome: 'Peak sales period supported.',
    roles: ['apm', 'po'],
  },
  {
    tag: 'Product improvements',
    title: 'Imports, receiving and KPI reporting',
    summary: 'Imports, alert noise in the Receiving app and missing KPIs slowed teams down.',
    did: 'Helped revamp the import feature, streamlined the alert and warning buttons in the Receiving app, and built KPI reports: YoY revenue, fulfilment by facility, and rejection reasons.',
    outcome: 'Clearer workflows and better visibility.',
    roles: ['po', 'pa'],
  },
];

export const CATALOG_SKUS = ['SKU-A', 'SKU-B', 'SKU-C'];

export const SAMPLE_IMPORT_ROWS = [
  { order: 'ORD-1001', sku: 'SKU-A', qty: '2' },
  { order: 'ORD-1002', sku: 'SKU-X', qty: '1' },
  { order: 'ORD-1003', sku: 'SKU-B', qty: '' },
  { order: 'ORD-1004', sku: 'SKU-C', qty: '5' },
];

export const CASE_STUDIES = [
  {
    id: 'google-maps',
    title: 'Google Maps',
    subtitle: 'Solving Last-100-Metre Navigation & Landmark Trust in Dense Urban Markets',
    context:
      'In high-density Indian cities, pin drops frequently land on the wrong side of gated complexes, narrow lanes, or multi-entrance malls—causing missed pickups, rider calls, and navigation abandonment.',
    usersAndPain: [
      'Two-wheeler commuters & delivery partners: Struggle with lane-level turn timing and flyover vs. service-road ambiguity.',
      'First-time visitors: Lose confidence in the final 100 metres when building entrances do not match street-centre coordinates.',
    ],
    opportunity:
      'RICE-prioritised bet: Verified Entrance Pins + Audio-First Landmark Cues (e.g., "Take the left after the Metro pillar / Apollo Pharmacy") over 3D AR overlays, which drain battery and require high-end sensors.',
    metrics: [
      'North Star: Successful route completion rate without mid-route re-routing.',
      'Secondary: Last-100m dwell time, call-to-confirm rate for ride/delivery partners, 28-day navigation retention.',
      'Guardrail: Voice prompt fatigue / mute rate and battery consumption per 30-min trip.',
    ],
    tradeoffs:
      'Crowdsourced entrance pins risk stale or spam edits—mitigated by weighting high-frequency delivery/ride-hailing GPS drop-off clusters above single user submissions.',
  },
  {
    id: 'shopify',
    title: 'Shopify',
    subtitle: 'Accelerating Time-to-First-Sale for Non-Technical SMB Merchants',
    context:
      'Many new SMB merchants sign up for a trial with high intent but churn before publishing their store because catalogue setup, shipping zones, and payment/tax configuration feel overwhelming.',
    usersAndPain: [
      'First-time D2C founders: Drop off between account creation and publishing their first 5 SKUs.',
      'Offline retailers migrating online: Have inventory in messy spreadsheets or WhatsApp catalogues rather than clean CSV schemas.',
    ],
    opportunity:
      'RICE-prioritised bet: Guided "15-Minute Storefront Launch" with AI-assisted catalogue import validation + pre-filled regional shipping/tax defaults, rather than building more advanced theme customisation.',
    metrics: [
      'North Star: % of trial merchants reaching first live order within 14 days.',
      'Secondary: Time to first 5 published products, checkout-ready activation rate, trial-to-paid conversion.',
      'Guardrail: Support ticket volume on misconfigured shipping/taxes and post-import SKU error rate.',
    ],
    tradeoffs:
      'Auto-selecting default shipping and theme presets speeds up activation but can reduce perceived brand uniqueness; solved via progressive disclosure after the first live product is published.',
  },
  {
    id: 'swiggy',
    title: 'Swiggy',
    subtitle: 'Reducing Post-Order Anxiety & Cancellations During Peak-Hour Delays',
    context:
      'During rain or dinner peaks, ETA extensions and silent kitchen delays trigger user anxiety, support-chat spikes, and avoidable cancellations—hurting both unit economics and repeat trust.',
    usersAndPain: [
      'Hungry time-sensitive diners: See static "Preparing" states for 20+ minutes without knowing if the delay is at the restaurant or rider dispatch.',
      'Support & ops teams: Absorb high "Where is my order?" ticket volume before an order is even genuinely late.',
    ],
    opportunity:
      'RICE-prioritised bet: Proactive Delay Transparency + Micro-Recovery (real-time kitchen vs. rider milestone confidence + instant small-value credit/free-add-on on verified >15m breach) over blanket coupons.',
    metrics: [
      'North Star: 30-day repeat order rate among users who experienced a delayed order.',
      'Secondary: Post-order cancellation rate, WISMO ("Where Is My Order") support contact rate, NPS on delayed orders.',
      'Guardrail: Promo/credit cost per delayed order and restaurant prep-time gaming.',
    ],
    tradeoffs:
      'Over-notifying users about minor 3-minute shifts increases anxiety; thresholds should trigger only when predicted delay crosses a meaningful confidence band (>8–10 mins).',
  },
];
