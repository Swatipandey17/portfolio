export const EMAIL = 'swatipandey170@gmail.com';

export const PROOF_POINTS = [
  {
    metric: 'Enterprise OMS Launch',
    role: 'Product Associate · 13-person team',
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

export const ENTERPRISE_OMS_CASE = [
  {
    label: 'Business context',
    text: 'A US-based enterprise retail client needed a unified Order Management System to coordinate e-commerce and store fulfilment workflows reliably at scale, including peak traffic periods.',
  },
  {
    label: 'User & operational problem',
    text: 'Operations teams lacked clean visibility into stuck orders (such as packed orders unshipped for days), faced noisy alerts in Receiving, and had manual bottlenecks across imports and checkout adjustments.',
  },
  {
    label: 'Product complexity',
    text: 'Coordinating order routing, inventory synchronisation, Shopify–OMS data mappings, fulfilment by facility, and real-time inventory visibility at checkout.',
  },
  {
    label: 'My ownership & decisions',
    text: 'Authored SOWs and PRDs, ran twice-weekly client discussions, prioritised the backlog using RICE, planned sprints, and coordinated a 13-person cross-functional team.',
  },
  {
    label: 'Challenges & trade-offs',
    text: 'Balanced urgent client requests against engineering capacity by sequencing core order/inventory flows, exception visibility, and peak-season read-replica readiness ahead of lower-impact UI requests.',
  },
  {
    label: 'Outcome & impact',
    text: 'Requirements reached engineering clearly with blockers tracked openly, Black Friday / Cyber Monday traffic was supported, and teams gained clearer operational KPIs and reduced manual effort.',
  },
];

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
  { title: 'Google Maps', summary: 'Lens: search success, route completion, navigation usage, retention.' },
  { title: 'Shopify', summary: 'Lens: merchant activation, time to first product listing, conversion.' },
  { title: 'Swiggy', summary: 'Lens: order conversion, delivery experience, repeat orders, cancellations.' },
];
