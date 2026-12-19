export const EMAIL = 'swatipandey170@gmail.com';

export const STATS = [
  { metric: '3 hrs → 15 min', label: 'Adding store data to an existing store (Store Launcher)' },
  { metric: '4 days → 30 min', label: 'OMS verification via a test and validation framework' },
  { metric: '1–2 days → 10 min', label: 'Bulk query, role and alert updates using Superset MCP' },
  { metric: '20+ docs · 20 dashboards', label: 'Troubleshooting guides and operational dashboards' },
];

export const WORK_ITEMS = [
  {
    tag: 'US-based enterprise retail client',
    title: 'Enterprise OMS implementation',
    image: 'images/oms-collab.jpg',
    imageAlt: 'Swati Pandey collaborating with engineers on barcode and OMS workflow testing',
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
    did: 'Owned and delivered a framework of services and SQL checks covering Shopify–OMS data mapping, order reconciliation and data consistency.',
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
    did: 'Built about 20 dashboards on Apache Superset; used Superset MCP to bulk-update queries, roles and alerts.',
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

export const SKILLS = [
  {
    title: 'Product management',
    items: 'Discovery, PRDs, SOWs, RICE prioritisation, sprint planning, UAT, stakeholder management.',
    proof: 'Shown in the enterprise OMS implementation.',
  },
  {
    title: 'Product analytics',
    items: 'SQL (joins, CTEs), Apache Superset, Tathya, OLAP reports with Apache NiFi, KPI reporting.',
    proof: 'Shown in the dashboards and KPI reports.',
  },
  {
    title: 'Technical',
    items: 'GraphQL, API testing, Postman, Playwright, Python, Shopify integrations, OMS and e-commerce systems.',
    proof: 'Shown in the validation framework and the user provisioning script.',
  },
  {
    title: 'AI and automation',
    items: 'Claude, Antigravity, MCP, AI-assisted workflows, spotting automation opportunities.',
    proof: 'Shown in the CSV import checker and Superset MCP.',
  },
  {
    title: 'HubSpot: practical skills demonstration',
    items: 'Placeholder: add the problem, approach, output and what it shows.',
    proof: '[Add evidence]',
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
  { title: 'Vogya', summary: '[Add product context and notes]' },
  { title: 'Google Maps', summary: 'Lens: search success, route completion, navigation usage, retention.' },
  { title: 'Shopify', summary: 'Lens: merchant activation, time to first product listing, conversion.' },
  { title: 'Swiggy', summary: 'Lens: order conversion, delivery experience, repeat orders, cancellations.' },
];
