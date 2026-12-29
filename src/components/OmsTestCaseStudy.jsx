import { useState } from 'react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Shopify Order',
    detail: 'Order data originates from Shopify as the upstream e-commerce source of truth.',
  },
  {
    step: '02',
    title: 'Integration Layer',
    detail: 'Order payloads and attributes are retrieved through the Shopify–OMS integration layer.',
  },
  {
    step: '03',
    title: 'OMS Logic',
    detail: 'Moqui-based OMS processes the order according to routing, mapping, and fulfilment rules.',
  },
  {
    step: '04',
    title: 'Validation Rules',
    detail: 'Service-based validation checks verify expected order states and business outcomes.',
  },
  {
    step: '05',
    title: 'GraphQL & SQL',
    detail: 'Shopify GraphQL data and OMS SQL records are compared where applicable for parity.',
  },
  {
    step: '06',
    title: 'Discrepancies',
    detail: 'Mismatches in order fields, mappings, or database state are flagged early.',
  },
  {
    step: '07',
    title: 'Results Review',
    detail: 'Test execution summaries are reviewed by product, QA, and engineering teams.',
  },
];

export default function OmsTestCaseStudy({ base }) {
  const [omsAfter, setOmsAfter] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="oms-test" className="cs">
      <div className="wrap">
        <p className="eyebrow">Product Case Study · Internal Tool · HotWax Commerce</p>
        <h2>OMS-Test: Validating an Order Flow Migration</h2>
        <p className="lead">
          Validating order flow migration through automated testing and data reconciliation—reducing repetitive manual
          verification from ~4 days to ~30 minutes.
        </p>

        <div className="card">
          <div className="meta-strip" style={{ marginTop: 0 }}>
            <div>
              <small>My Role</small>
              <span>Product Associate / Product Initiative Owner</span>
            </div>
            <div>
              <small>Domain</small>
              <span>B2B SaaS · E-commerce · Order Management</span>
            </div>
            <div>
              <small>Focus</small>
              <span>Migration Validation · Test Automation · Data Reconciliation</span>
            </div>
          </div>

          <span className="tag c">Order-flow validation turnaround</span>
          <div className="big">{omsAfter ? '~30 minutes' : '4 days → 30 minutes'}</div>
          <p style={{ color: 'var(--mute)', marginTop: 0 }}>
            From repetitive manual validation to a more automated and repeatable testing workflow.
          </p>

          <div className="lens" role="group" aria-label="Before or after">
            <button type="button" aria-pressed={!omsAfter} onClick={() => setOmsAfter(false)}>
              Before: manual validation (~4 days)
            </button>
            <button type="button" aria-pressed={omsAfter} onClick={() => setOmsAfter(true)}>
              After: OMS-Test framework (~30 min)
            </button>
          </div>
          <div className="bars">
            <div className="bar" style={{ width: omsAfter ? '4%' : '100%' }}>
              {omsAfter ? '~30 min' : '~4 days'}
            </div>
          </div>
          <p style={{ color: 'var(--mute)', fontSize: 13 }}>
            Calculated ~99.5% reduction in turnaround time (based on 4 days = 96 hours vs. 30 minutes). Bar length is
            illustrative.
          </p>

          <figure className="cs-figure" style={{ marginBottom: 14 }}>
            <img
              src={`${base}images/oms-validation-visual.jpg`}
              alt="Conceptual OMS-Test validation flow from Shopify Storefront through OMS Validation Engine to Verified Order State"
              loading="lazy"
            />
            <figcaption>
              Conceptual workflow illustration (no real customer data, credentials, or proprietary schemas shown).
            </figcaption>
          </figure>

          <button
            className="read-more-btn"
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Show less ↑' : 'Read full case study →'}
          </button>

          {expanded && (
            <div className="cs-detail">
              <h3>The Business Context — When order systems change, validation becomes critical</h3>
              <p>
                Enterprise retail OMS workflows involve order imports, data transformations, processing rules, and
                downstream fulfilment. During HotWax Commerce’s migration from Apache OFBiz-based OMS workflows to
                Moqui-based workflows, it was critical to verify that order processing remained consistent and
                reliable.
              </p>
              <div className="flow">
                <div>Shopify</div>
                <div>Order Data</div>
                <div>OMS Migration / Processing</div>
                <div>Moqui OMS</div>
                <div>Validation &amp; Reconciliation</div>
                <div>Test Results</div>
              </div>

              <h3>The Problem — Four days of manual validation</h3>
              <div className="steps-3">
                <div className="step-card">
                  <strong>01 · Bottleneck</strong>
                  <h4>Repetitive Validation</h4>
                  <p>Testing order scenarios required repetitive checks across systems and workflows.</p>
                </div>
                <div className="step-card">
                  <strong>02 · Risk</strong>
                  <h4>Data Consistency</h4>
                  <p>Order data needed to be compared across Shopify and OMS processing to identify discrepancies.</p>
                </div>
                <div className="step-card">
                  <strong>03 · Delay</strong>
                  <h4>Slow Regression Testing</h4>
                  <p>Validating migration changes and business rules manually increased verification time.</p>
                </div>
              </div>

              <h3>Product Thinking — I focused on making validation repeatable</h3>
              <p>
                The goal was not simply executing one-off tests faster, but creating a reusable validation process that
                reduced repetitive manual work across migration cycles.
              </p>
              <div className="steps-3">
                <div className="step-card">
                  <strong>01 — UNDERSTAND</strong>
                  <h4>Map dependencies</h4>
                  <p>Identify repetitive validation tasks, order-flow dependencies, and data consistency needs.</p>
                </div>
                <div className="step-card">
                  <strong>02 — STANDARDIZE</strong>
                  <h4>Define checks</h4>
                  <p>Structure validation workflows and define how order data and processing outcomes are checked.</p>
                </div>
                <div className="step-card">
                  <strong>03 — AUTOMATE</strong>
                  <h4>Build repeatability</h4>
                  <p>Use automated scripts, integration testing, and data reconciliation to reduce manual effort.</p>
                </div>
              </div>

              <h3>The Solution — Introducing OMS-Test</h3>
              <p>An internal OMS Test &amp; Validation Framework designed to standardise and speed up migration testing.</p>
              <div className="concept-panel">
                <span className="tag c">Conceptual Illustration (Not a Production Screenshot)</span>
                <div className="concept-rows">
                  <div className="concept-pill">
                    <strong>Order Validation Status</strong>
                    Migration scenario pass/fail state
                  </div>
                  <div className="concept-pill">
                    <strong>Source-to-OMS Parity</strong>
                    Shopify vs. OMS field comparison
                  </div>
                  <div className="concept-pill">
                    <strong>Discrepancy Flags</strong>
                    Early identification of mismatches
                  </div>
                  <div className="concept-pill">
                    <strong>Validation Summary</strong>
                    Repeatable review for QA &amp; devs
                  </div>
                </div>
              </div>

              <div className="cs-grid">
                <div className="cs-box">
                  <h4>Order Flow Validation</h4>
                  <p>Validate order processing and migration scenarios across integrated systems.</p>
                </div>
                <div className="cs-box">
                  <h4>Data Reconciliation</h4>
                  <p>Compare Shopify order data with OMS records to identify inconsistencies.</p>
                </div>
                <div className="cs-box">
                  <h4>Automated Test Execution</h4>
                  <p>Reduce repetitive manual testing through automated scripts and integration tests.</p>
                </div>
                <div className="cs-box">
                  <h4>Regression Validation</h4>
                  <p>Support repeatable validation when workflows or system behaviour change.</p>
                </div>
              </div>

              <h3>Technical Workflow — How validation works (click a stage)</h3>
              <div className="wf-steps" role="group" aria-label="OMS-Test workflow stages">
                {WORKFLOW_STEPS.map((w, idx) => (
                  <button
                    key={w.step}
                    type="button"
                    className="wf-btn"
                    aria-pressed={activeStep === idx}
                    onClick={() => setActiveStep(idx)}
                  >
                    <span>Step {w.step}</span>
                    <strong>{w.title}</strong>
                  </button>
                ))}
              </div>
              <div className="wf-detail">
                <strong>
                  Step {WORKFLOW_STEPS[activeStep].step} · {WORKFLOW_STEPS[activeStep].title}:
                </strong>{' '}
                {WORKFLOW_STEPS[activeStep].detail}
              </div>

              <h3>Testing Architecture — Built around repeatable validation</h3>
              <div className="steps-3">
                <div className="step-card">
                  <strong>API &amp; INTEGRATION</strong>
                  <h4>Shopify GraphQL &amp; Postman</h4>
                  <p>Retrieving and inspecting upstream order payloads and integration responses.</p>
                </div>
                <div className="step-card">
                  <strong>DATA-LEVEL</strong>
                  <h4>SQL &amp; Data Reconciliation</h4>
                  <p>Comparing OMS database records and order mappings against expected states.</p>
                </div>
                <div className="step-card">
                  <strong>WORKFLOW &amp; REGRESSION</strong>
                  <h4>Spock, Playwright &amp; Scripts</h4>
                  <p>Supporting repeatable service-level and end-to-end regression verification.</p>
                </div>
              </div>

              <h3>Before vs After — A significant reduction in validation effort</h3>
              <div className="ba-grid">
                <div className="ba-card">
                  <h4>Before · Manual validation</h4>
                  <div className="big">~4 days</div>
                  <ul className="cs-list">
                    <li>Repetitive manual verification</li>
                    <li>Manual cross-system data comparison</li>
                    <li>Slower regression validation</li>
                    <li>Greater testing effort</li>
                  </ul>
                </div>
                <div className="ba-card after">
                  <h4>After · OMS-Test framework</h4>
                  <div className="big">~30 minutes</div>
                  <ul className="cs-list">
                    <li>More repeatable validation</li>
                    <li>Automated testing support</li>
                    <li>Faster identification of inconsistencies</li>
                    <li>~99.5% calculated reduction in turnaround time</li>
                  </ul>
                </div>
              </div>

              <h3>My Contribution &amp; Impact</h3>
              <p>
                Collaborated with engineering and QA teams to identify manual testing bottlenecks, structure business and
                technical validation requirements, understand OMS order flows and cross-system discrepancies, and
                deliver an internal reusable validation solution—reducing turnaround from <strong>4 days</strong> to{' '}
                <strong>30 minutes</strong> (~99.5% calculated time reduction based on 96 hours vs. 30 minutes).
              </p>

              <h3>Learnings &amp; Closing</h3>
              <ul className="cs-list">
                <li>Product opportunities often emerge from repetitive operational bottlenecks.</li>
                <li>Automation is most valuable when it standardises a reliable workflow.</li>
                <li>Data consistency is critical in enterprise integrations.</li>
                <li>Product managers benefit from understanding APIs, databases, and system behaviour.</li>
                <li>Technical solutions should be evaluated through measurable operational impact.</li>
              </ul>
              <p style={{ marginTop: 14 }}>
                <a className="btn" href="#top">
                  Back to Top ↑
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
