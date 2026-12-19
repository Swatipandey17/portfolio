import { useEffect, useState } from 'react';
import {
  CASE_STUDIES,
  CATALOG_SKUS,
  EMAIL,
  ENTERPRISE_OMS_CASE,
  PROOF_POINTS,
  SAMPLE_IMPORT_ROWS,
  WORK_ITEMS,
} from './data/portfolioData';

const base = import.meta.env.BASE_URL;

function getRowIssue(row) {
  if (!CATALOG_SKUS.includes(row.sku)) {
    return `references missing product ${row.sku}`;
  }
  if (row.qty === '') {
    return 'quantity is blank';
  }
  return '';
}

export default function App() {
  const [roleFilter, setRoleFilter] = useState('all');
  const [omsAfter, setOmsAfter] = useState(false);
  const [checkedImport, setCheckedImport] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = (e) => {
    e?.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const importIssues = checkedImport
    ? SAMPLE_IMPORT_ROWS.map((row) => ({ ...row, issue: getRowIssue(row) }))
    : [];
  const foundIssues = importIssues.filter((r) => r.issue);

  return (
    <>
      <nav aria-label="Main">
        <div className="wrap">
          <a className="brand" href="#top" onClick={scrollToTop}>
            Swati Pandey
          </a>
          <a href="#work">Experience</a>
          <a href="#oms-case">Case studies</a>
          <a href="#decisions">Product decisions</a>
          <a href="#oms-test">OMS-Test</a>
          <a href="#beyond">Beyond delivery</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="wrap hero" id="top">
        <p className="hero-name">Swati Pandey</p>
        <p className="eyebrow">Product Associate · Aspiring APM · B2B SaaS · AI Products</p>
        <h1>
          I turn complex business problems into <em>scalable product solutions.</em>
        </h1>
        <p className="role">Product Associate, HotWax Commerce · Nearly 3 years in B2B SaaS &amp; Enterprise OMS</p>
        <p className="lead" style={{ margin: 0 }}>
          Through product discovery, technical collaboration, and data-driven execution, I take operational and customer
          pain points from problem framing to production.
        </p>
        <div className="btns">
          <a className="btn p" href="#oms-case">
            View Case Studies
          </a>
          <a className="btn" href={`${base}Swati_Pandey_Resume.pdf`} target="_blank" rel="noopener noreferrer">
            Download Resume
          </a>
          <a className="btn" href="#contact">
            Contact Me
          </a>
        </div>
        <div className="stats">
          {PROOF_POINTS.map((s) => (
            <div className="stat" key={s.metric}>
              <strong>{s.metric}</strong>
              <span className="stat-role">{s.role}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </header>

      <section id="work">
        <div className="wrap">
          <p className="eyebrow">Experience &amp; Delivery</p>
          <h2>From Product Associate Intern to Product Associate</h2>
          <p className="lead">
            Nearly three years at HotWax Commerce—from analysing 90 days of support tickets to leading enterprise OMS
            delivery and shipping AI/automation tooling.
          </p>
          <div className="tl">
            <div>
              <strong>Product Associate</strong> <small>· Aug 2024 – Nov 2026</small>
              <br />
              Enterprise OMS implementation, product analytics (20+ Superset dashboards, Superset MCP), AI-assisted
              tooling, peak-season readiness.
            </div>
            <div>
              <strong>Product Associate Intern</strong> <small>· Feb 2024 – Jul 2024</small>
              <br />
              Analysed ~90 days of Slack and call history to identify recurring issues; wrote 20+ GitBook troubleshooting
              guides; built reusable response templates; supported the UCG sprint.
            </div>
          </div>

          <div className="lens" role="group" aria-label="Highlight by role">
            <span>Highlight for:</span>
            {[
              { id: 'all', label: 'All' },
              { id: 'apm', label: 'APM' },
              { id: 'po', label: 'Product Owner' },
              { id: 'pa', label: 'Product Analyst' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                aria-pressed={roleFilter === btn.id}
                onClick={() => setRoleFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="grid">
            {WORK_ITEMS.map((item) => {
              const dimmed = roleFilter !== 'all' && !item.roles.includes(roleFilter);
              return (
                <article className={`card${dimmed ? ' dim' : ''}`} key={item.title}>
                  {item.image && (
                    <div className="card-media">
                      <img src={`${base}${item.image}`} alt={item.imageAlt || item.title} loading="lazy" />
                    </div>
                  )}
                  <span className="tag c">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <details>
                    <summary>My role and outcome</summary>
                    <dl>
                      <dt>What I did</dt>
                      <dd>{item.did}</dd>
                      <dt>Outcome</dt>
                      <dd>{item.outcome}</dd>
                    </dl>
                  </details>
                  {item.caseStudyHref && (
                    <p style={{ marginTop: 12 }}>
                      <a href={item.caseStudyHref}>
                        <b>Read the full case study →</b>
                      </a>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="oms-case" className="cs">
        <div className="wrap">
          <p className="eyebrow">Featured Case Study</p>
          <h2>Enterprise Order Management System Implementation</h2>
          <p className="lead">
            End-to-end product coordination for a US-based enterprise retail client—aligning business goals, order &amp;
            inventory complexity, and engineering execution.
          </p>

          <div className="cs-grid">
            {ENTERPRISE_OMS_CASE.map((item) => (
              <div className="cs-box" key={item.label}>
                <h4>{item.label}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <h3>Reflection: what I would improve if I owned the product today</h3>
          <p>
            If I owned the OMS product area today, I would invest earlier in proactive exception detection and self-serve
            validation before UAT bottlenecks build up—automating order-exception triage (surfacing stuck orders with
            suggested fixes) and embedding pre-flight checks directly into merchant import and onboarding flows.
          </p>
        </div>
      </section>

      <section id="decisions">
        <div className="wrap">
          <p className="eyebrow">Product Decisions &amp; Thinking</p>
          <h2>How I frame problems, weigh alternatives, and measure success</h2>
          <p className="lead">
            Beyond delivery: the product judgment, trade-offs, and metrics behind my initiatives and 0-to-1 concepts.
          </p>

          <div className="grid-2">
            <article className="card" id="store-launcher">
              <span className="tag c">Product Initiative</span>
              <h3>Store Launcher: Why automate store setup?</h3>
              <div className="big">3 hrs → 15 min</div>
              <dl>
                <dt>Problem &amp; user</dt>
                <dd>
                  Internal implementation teams and clients spent ~3 hours manually configuring products, categories, and
                  inventory on every existing store setup.
                </dd>
                <dt>Alternatives considered</dt>
                <dd>
                  Standardising manual CSV templates + checklists (still error-prone and slow) vs. engineering-only
                  backend scripts (not reusable by product/ops).
                </dd>
                <dt>Why automation was selected</dt>
                <dd>
                  A guided Store Launcher workflow cuts setup time by ~92%, removes human copy-paste errors, and scales
                  across future client onboardings.
                </dd>
                <dt>How success was measured</dt>
                <dd>End-to-end store data setup time dropped from ~3 hours to ~15 minutes.</dd>
              </dl>
              <p style={{ marginTop: 14 }}>
                <a className="btn" href="https://github.com/swati1717/store-launcher" target="_blank" rel="noopener noreferrer">
                  View on GitHub ↗
                </a>
              </p>
            </article>

            <article className="card" id="ayurveda-platform">
              <span className="tag c">0-to-1 Product Concept</span>
              <h3>Ayurveda Consultation Platform</h3>
              <p>
                A 0-to-1 product concept for booking and running online Ayurveda consultations, designed around trust,
                low-friction scheduling, and repeat care.
              </p>
              <dl>
                <dt>Target user &amp; journey</dt>
                <dd>
                  First-time and returning wellness patients: symptom discovery → practitioner match → slot booking →
                  payment → video/async consultation → follow-up plan.
                </dd>
                <dt>MVP scope &amp; prioritisation</dt>
                <dd>
                  Prioritised practitioner availability, 2-step booking, and reliable payment confirmation over social
                  feeds or complex EHR integrations in v1.
                </dd>
                <dt>Booking &amp; payment friction</dt>
                <dd>
                  Minimised drop-off by avoiding forced account creation before slot selection and supporting instant UPI
                  / retry-friendly payment states.
                </dd>
                <dt>Launch &amp; iteration strategy</dt>
                <dd>
                  Start with a focused cohort of practitioners, review drop-off at each funnel step, and iterate on
                  reminder nudges and follow-up booking.
                </dd>
              </dl>
            </article>

            <article className="card">
              <span className="tag c">Product Analytics</span>
              <h3>What would I measure &amp; why?</h3>
              <p>North-star and funnel metrics for the Ayurveda Consultation Platform:</p>
              <ul className="metric-list">
                <li>
                  <strong>Booking conversion rate:</strong> Measures whether slot discovery and UX reduce top-of-funnel
                  friction.
                </li>
                <li>
                  <strong>Payment success rate:</strong> Catches gateway failures or trust drop-offs at the highest-intent
                  step.
                </li>
                <li>
                  <strong>Appointment completion rate:</strong> Verifies patients and practitioners actually connect after
                  booking.
                </li>
                <li>
                  <strong>Cancellation rate:</strong> Signals scheduling mismatch, poor reminders, or long wait times.
                </li>
                <li>
                  <strong>Repeat consultation rate:</strong> Core retention signal showing patients got real value.
                </li>
              </ul>
            </article>

            <article className="card">
              <span className="tag">AI Concepts · Grounded in Ops</span>
              <h3>Order Exception Copilot &amp; Client Signal Miner</h3>
              <dl>
                <dt>Order Exception Copilot (Concept)</dt>
                <dd>
                  Detects stuck orders (e.g. packed but unshipped for days), explains likely root cause, and recommends
                  the next action—targeting faster time-to-detect and resolution.
                </dd>
                <dt>Client Signal Miner (Concept)</dt>
                <dd>
                  Clusters recurring Slack threads, tickets, and call notes by frequency and client impact—building on my
                  90-day ticket analysis to turn support noise into evidence-based roadmap inputs.
                </dd>
              </dl>
            </article>
          </div>

          <article className="card demo" style={{ marginTop: 18 }}>
            <span className="tag c">Shipped AI Feature · Interactive Demo</span>
            <h3>AI CSV Import Checker (30 min → 10 sec)</h3>
            <p>
              Shipped to flag import errors—such as an order referencing a missing SKU or blank quantity—before they fail
              downstream. Simplified simulation with sample data:
            </p>
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>SKU</th>
                  <th>Qty</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_IMPORT_ROWS.map((row) => {
                  const issue = checkedImport ? getRowIssue(row) : '';
                  return (
                    <tr key={row.order} className={issue ? 'bad' : ''}>
                      <td>{row.order}</td>
                      <td>{row.sku}</td>
                      <td>{row.qty || '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <button className="run" type="button" onClick={() => setCheckedImport(true)}>
              Check import
            </button>
            <div className="out" aria-live="polite">
              {checkedImport &&
                `${foundIssues.length} issues found. ${foundIssues
                  .map((r) => `${r.order}: ${r.issue}`)
                  .join('; ')}.`}
            </div>
          </article>
        </div>
      </section>

      <section id="oms-test" className="cs">
        <div className="wrap">
          <p className="eyebrow">Case Study</p>
          <h2>OMS-Test: validating an order flow migration</h2>
          <p className="lead">
            An internal HotWax Commerce capability built during the Apache OFBiz-to-Moqui migration. Sanitised,
            high-level account with no proprietary schemas or client data.
          </p>

          <div className="card">
            <span className="tag c">Reported result</span>
            <div className="big">{omsAfter ? '~30 min' : '~4 days'}</div>
            <div className="lens" role="group" aria-label="Before or after">
              <button type="button" aria-pressed={!omsAfter} onClick={() => setOmsAfter(false)}>
                Before: manual verification
              </button>
              <button type="button" aria-pressed={omsAfter} onClick={() => setOmsAfter(true)}>
                After: validation framework
              </button>
            </div>
            <div className="bars">
              <div className="bar" style={{ width: omsAfter ? '4%' : '100%' }}>
                {omsAfter ? '~30 min' : '~4 days'}
              </div>
            </div>
            <p style={{ color: 'var(--mute)', fontSize: 13 }}>
              Reported reduction in verification time. Bar length is illustrative, not to scale.
            </p>
          </div>

          <h3>Problem &amp; solution</h3>
          <p>
            Manual verification of Shopify-to-OMS mappings, order reconciliation, and database consistency took ~4 days
            and delayed feedback during the OFBiz-to-Moqui rewrite. I owned the problem end to end—defining business and
            technical validation requirements with engineering and QA to deliver a repeatable service- and SQL-based
            framework that cut verification to ~30 minutes.
          </p>

          <figure className="cs-figure">
            <img
              src={`${base}images/oms-validation-visual.jpg`}
              alt="Conceptual OMS-Test validation flow from Shopify Storefront through OMS Validation Engine to Verified Order State"
              loading="lazy"
            />
            <figcaption>
              Conceptual validation flow (AI-generated editorial diagram; no proprietary screens or schemas).
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="beyond">
        <div className="wrap">
          <p className="eyebrow">Beyond Product Delivery</p>
          <h2>Leadership, collaboration &amp; community</h2>
          <p className="lead">
            Supporting evidence of influence without formal authority—cross-functional coordination, hiring panels, and
            open-source workshops.
          </p>
          <div className="grid">
            <article className="card">
              <div className="media-pair">
                <img
                  src={`${base}images/cycle-count.jpg`}
                  alt="Swati Pandey using a barcode scanner to test inventory cycle count workflows"
                  loading="lazy"
                />
                <img
                  src={`${base}images/oms-collab.jpg`}
                  alt="Swati Pandey reviewing cycle count and barcode scan data with teammates"
                  loading="lazy"
                />
              </div>
              <span className="tag c">Leadership &amp; Collaboration</span>
              <h3>Cycle Count discovery &amp; cross-functional alignment</h3>
              <p>
                Partnered with store operations, engineering, and QA to shape the Cycle Count inventory workflow—aligning
                field requirements with technical feasibility and validating barcode scan flows in practice.
              </p>
            </article>

            <article className="card">
              <div className="card-media">
                <img
                  src={`${base}images/interview-panel.jpg`}
                  alt="Swati Pandey at an interview panel desk with laptop and notebook"
                  loading="lazy"
                />
              </div>
              <span className="tag c">Hiring &amp; Mentoring</span>
              <h3>Interviewed 200+ candidates</h3>
              <p>
                Evaluated product and analyst candidates on structured problem-solving, communication, and product
                thinking—sharpening my own bar for clear, evidence-backed product judgment.
              </p>
            </article>

            <article className="card">
              <div className="media-pair">
                <img
                  src={`${base}images/hacktoberfest-award.jpg`}
                  alt="Swati Pandey presenting a certificate of achievement at HotWax Hacktoberfest meetup"
                  loading="lazy"
                />
                <img
                  src={`${base}images/workshop-team.jpg`}
                  alt="HotWax Commerce team workshop session"
                  loading="lazy"
                />
              </div>
              <span className="tag">Open Source &amp; Community</span>
              <h3>Hacktoberfest &amp; internal workshops</h3>
              <p>
                Coordinated Hacktoberfest meetups and internal technical workshops at HotWax Commerce, helping onboard
                contributors and foster collaborative engineering–product culture.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="cases">
        <div className="wrap">
          <p className="eyebrow">Independent Product Analyses</p>
          <h2>How I break down consumer products</h2>
          <p className="lead">
            Product tear-downs structured around user pain points, RICE prioritisation, and success metrics.
          </p>
          <div className="grid">
            {CASE_STUDIES.map((c) => (
              <article className="card" key={c.title}>
                <span className="tag">Product tear-down</span>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk product.</h2>
          <p className="lead">Open to Associate Product Manager, Product Owner and Product Analyst roles across India.</p>
          <div className="btns" style={{ marginBottom: 0 }}>
            <a className="btn p" href={`mailto:${EMAIL}?subject=APM%20role%20opportunity`}>
              Email me
            </a>
            <a
              className="btn"
              href="https://www.linkedin.com/in/swati-pandey-5a5562201/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="btn"
              href="https://github.com/swati1717/store-launcher"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          Swati Pandey · B.Tech Information Technology (AI), Medi-Caps University, Indore · Based in India
        </div>
      </footer>

      <div className="fab-stack">
        <button
          className="theme-fab"
          type="button"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setIsDark((prev) => !prev)}
        >
          {isDark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
        {showTopBtn && (
          <button
            className="back-top"
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
          >
            ↑ Top
          </button>
        )}
      </div>
    </>
  );
}
