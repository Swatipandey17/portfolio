export const EMAIL = 'swatipandey1703@gmail.com';

export const PROOF_POINTS = [
  {
    metric: 'Enterprise OMS Launch',
    role: 'Product Coordination · 13-person team',
    label: 'Authored PRDs & SOWs, ran RICE prioritisation, and coordinated sprint delivery for a US retail client.',
  },
  {
    metric: '4 days → 30 min',
    role: 'Validation Lead · OMS-Test',
    label: 'Defined validation requirements and partnered with engineering & QA on service + SQL checks during migration.',
  },
  {
    metric: '3 hrs → 15 min',
    role: 'Product Initiative · Store Launcher',
    label: 'Automated repetitive store data setup by framing the workflow, user pain, and product requirements.',
  },
];

export const AYURVEDA_PROJECT = {
  title: 'Ayurveda Consultation Platform',
  subtitle: '0-to-1 Product Development | AI-Assisted Development',
  liveUrl: 'https://rajnishayurveda.care0.workers.dev',
  githubUrl: 'https://github.com/Swatipandey17/ayurveda-consult',
  guidePdf: 'Ayurveda_Consultation_Guide.pdf',
  situation:
    'In direct discovery discussions with Dr. Rajnish Pandey, we analysed his actual patient base and clinic bottlenecks: many patients are elderly (70+) and semi-urban families who struggled with English-heavy apps, typing on small forms, and mandatory app downloads—while the doctor needed to keep his personal phone/UPI private.',
  task:
    'Design and ship a zero-commission, browser-first digital clinic connecting patients directly with Dr. Rajnish Pandey via chat (₹100), voice (₹100), and video (₹150) with minimal booking friction.',
  actions: [
    'Translated doctor & patient discovery insights into zero-login browsing, 2-step name-only booking (age removed, phone optional), and family proxy booking for parents.',
    'Integrated a 1-click Hindi/English toggle and a Hindi-to-English Voice Assistant (आवाज़ सहायक) with adjustable speech speed for elderly and non-typing users.',
    'Designed a privacy-first UPI QR payment workflow with screenshot upload and a transparent 15-minute manual verification SLA—eliminating card/netbanking failures and keeping the doctor’s personal phone/UPI private.',
    'Prioritised core MVP workflows (auto-opening consultation rooms 15 mins prior, doctor slot blocking, unread alerts, and digital prescriptions) over complex EHR integrations to accelerate launch.',
  ],
  result:
    'Delivered a live, accessible 0-to-1 consultation platform shaped directly by doctor interviews and patient accessibility analysis.',
  decisions: [
    {
      label: 'User discovery with Dr. Rajnish Pandey',
      detail: 'Analysed real patient demographics (70+ elderly & semi-urban families) to strip out typing-heavy steps and add Hindi voice assistance.',
    },
    {
      label: 'Why QR + 15-min manual verification over a payment gateway?',
      detail: 'Avoids gateway failures and MDR fees on ₹100–₹150 tickets while protecting the doctor’s personal phone/UPI number.',
    },
    {
      label: 'What I would measure post-launch',
      detail: 'Booking conversion, payment verification SLA (<15m), appointment completion rate, and repeat consultation rate.',
    },
  ],
};

export const WORK_ITEMS = [
  {
    tag: 'Operations',
    title: 'AI-flagged CSV import issues',
    summary: 'Manual checks for CSV import errors—such as an order referencing a missing product—slowed operations.',
    did: 'Defined product requirements for a one-click AI-powered CSV validation feature and partnered with engineering to ship it.',
    outcome: 'Manual validation dropped from ~30 minutes to ~10 seconds.',
    roles: ['apm', 'pa'],
  },
  {
    tag: 'Analytics · Internship & Delivery',
    title: 'Operational dashboards and Superset MCP',
    summary: 'Teams needed visibility into exceptions, such as orders packed but unshipped for days.',
    did: 'Built 20 operational KPI dashboards on Apache Superset (Tathya) during my internship; later used Superset MCP to bulk-update queries, roles and alerts.',
    outcome: 'Clearer exception visibility and 1–2 days of manual bulk updates reduced to ~10 minutes.',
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
    subtitle: 'Hypothesis: Solving Last-100-Metre Navigation & Landmark Trust in Dense Urban Markets',
    context:
      'In high-density Indian cities, pin drops can land on the wrong side of gated complexes, narrow lanes, or multi-entrance malls—causing missed pickups, rider calls, and navigation abandonment.',
    usersAndPain: [
      'Two-wheeler commuters & delivery partners: Face lane-level turn timing and flyover vs. service-road ambiguity.',
      'First-time visitors: Lose confidence in the final 100 metres when building entrances do not match street-centre coordinates.',
    ],
    opportunity:
      'Proposed RICE-prioritised bet: Verified Entrance Pins + Audio-First Landmark Cues (e.g., "Take the left after the Metro pillar / Apollo Pharmacy") over 3D AR overlays, which drain battery and require high-end sensors.',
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
    subtitle: 'Hypothesis: Accelerating Time-to-First-Sale for Non-Technical SMB Merchants',
    context:
      'New SMB merchants can sign up for a trial with high intent but churn before publishing their store if catalogue setup, shipping zones, and payment/tax configuration feel overwhelming.',
    usersAndPain: [
      'First-time D2C founders: Drop off between account creation and publishing their first 5 SKUs.',
      'Offline retailers migrating online: Hold inventory in messy spreadsheets or WhatsApp catalogues rather than clean CSV schemas.',
    ],
    opportunity:
      'Proposed RICE-prioritised bet: Guided "15-Minute Storefront Launch" with AI-assisted catalogue import validation + pre-filled regional shipping/tax defaults, rather than adding more advanced theme customisation.',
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
    subtitle: 'Hypothesis: Reducing Post-Order Anxiety & Cancellations During Peak-Hour Delays',
    context:
      'During rain or dinner peaks, ETA extensions and silent kitchen delays can trigger user anxiety, support-chat spikes, and avoidable cancellations—hurting unit economics and repeat trust.',
    usersAndPain: [
      'Hungry time-sensitive diners: See static "Preparing" states without knowing if the delay is at the restaurant or rider dispatch.',
      'Support & ops teams: Absorb high "Where is my order?" ticket volume before an order is genuinely late.',
    ],
    opportunity:
      'Proposed RICE-prioritised bet: Proactive Delay Transparency + Micro-Recovery (real-time kitchen vs. rider milestone confidence + instant small-value credit/free-add-on on verified >15m breach) over blanket coupons.',
    metrics: [
      'North Star: 30-day repeat order rate among users who experienced a delayed order.',
      'Secondary: Post-order cancellation rate, WISMO ("Where Is My Order") support contact rate, NPS on delayed orders.',
      'Guardrail: Promo/credit cost per delayed order and restaurant prep-time gaming.',
    ],
    tradeoffs:
      'Over-notifying users about minor 3-minute shifts increases anxiety; thresholds should trigger only when predicted delay crosses a meaningful confidence band (>8–10 mins).',
  },
];
