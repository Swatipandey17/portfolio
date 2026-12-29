import { useEffect, useState } from 'react';
import AyurvedaCaseStudy from './components/AyurvedaCaseStudy';
import OmsTestCaseStudy from './components/OmsTestCaseStudy';
import {
  CASE_STUDIES,
  CATALOG_SKUS,
  EMAIL,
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
  const [omsExpanded, setOmsExpanded] = useState(false);
  const [checkedImport, setCheckedImport] = useState(false);
  const [activeCaseId, setActiveCaseId] = useState(CASE_STUDIES[0].id);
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
  const activeCase = CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];

  return (
    <>
      <nav aria-label="Main">
        <div className="wrap">
          <a className="brand" href="#top" onClick={scrollToTop}>
            Swati Pandey
          </a>
          <a href="#oms-case">OMS Case</a>
          <a href="#oms-test">OMS-Test</a>
          <a href="#ayurveda-platform">Ayurveda</a>
          <a href="#work">Other Work</a>
          <a href="#beyond">Beyond</a>
          <a href="#cases">Teardowns</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="wrap hero" id="top">
        <p className="hero-name">Swati Pandey</p>
        <p className="eyebrow">Associate Product Manager · B2B SaaS · AI Products</p>
        <h1>
          I turn complex business problems into <em>scalable product solutions.</em>
        </h1>
        <p className="role">Nearly 3 years in B2B SaaS &amp; Enterprise OMS · HotWax Commerce</p>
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

      <section id="oms-case" className="cs">
        <div className="wrap">
          <p className="eyebrow">Featured Case Study | B2B SaaS | Enterprise Retail | Product Execution</p>
          <h2>Enterprise Order Management System Implementation</h2>
          <p className="lead">
            Coordinated end-to-end OMS implementation for a US-based enterprise retail client, translating complex
            business and fulfilment requirements into engineering execution.
          </p>

          <div className="card">
            <div className="cs-summary-row">
              <div className="cs-box">
                <h4>The Problem</h4>
                <p>
                  Limited visibility into stuck orders, noisy receiving alerts, manual import bottlenecks, and inventory
                  inconsistencies during peak traffic.
                </p>
              </div>
              <div className="cs-box">
                <h4>Hard Trade-off &amp; Pushback</h4>
                <p>
                  Pushed back on lower-impact UI requests ahead of peak season using RICE scoring—prioritising
                  read-replica capacity, inventory sync accuracy, and exception visibility instead.
                </p>
              </div>
              <div className="cs-box">
                <h4>Outcome</h4>
                <p>
                  Launched on schedule across a 13-member team, supported Black Friday &amp; Cyber Monday traffic, and
                  improved operational exception visibility.
                </p>
              </div>
            </div>

            <button
              className="read-more-btn"
              type="button"
              aria-expanded={omsExpanded}
              onClick={() => setOmsExpanded((prev) => !prev)}
            >
              {omsExpanded ? 'Show less ↑' : 'Read full case study →'}
            </button>

            {omsExpanded && (
              <div className="cs-detail">
                <h3>Business &amp; User Problem</h3>
                <p>
                  The retailer faced operational challenges across e-commerce and store fulfilment, including limited
                  visibility into stuck orders, noisy receiving alerts, manual import bottlenecks, and inventory
                  inconsistencies during peak traffic.
                </p>

                <h3>My Role &amp; Ownership</h3>
                <ul className="cs-list">
                  <li>
                    Authored PRDs, SOWs, and functional workflows, translating client requirements into actionable
                    engineering tasks.
                  </li>
                  <li>
                    Led twice-weekly client discussions to align business priorities, clarify requirements, and track
                    blockers.
                  </li>
                  <li>
                    Prioritised features using RICE and coordinated sprint execution across a 13-member cross-functional
                    team.
                  </li>
                  <li>
                    Worked across order routing, Shopify–OMS data mapping, inventory synchronisation, and fulfilment
                    workflows.
                  </li>
                </ul>

                <h3>Key Product Decision — Pushing Back on UI Requests Before Peak Season</h3>
                <p>
                  When urgent client UI enhancement requests competed with engineering capacity ahead of Black Friday and
                  Cyber Monday, I used RICE scoring in client discussions to push back on lower-impact UI changes and
                  sequence core order/inventory reliability, read-replica scaling, and exception visibility first—keeping
                  peak-season checkout stable and the launch on schedule.
                </p>

                <h3>Challenges &amp; Outcomes</h3>
                <ul className="cs-list">
                  <li>Coordinated complex OMS workflows through implementation and production launch.</li>
                  <li>
                    Supported Black Friday and Cyber Monday readiness through inventory visibility and read-replica
                    planning.
                  </li>
                  <li>
                    Improved operational visibility through dashboards and exception tracking, helping teams identify
                    fulfilment bottlenecks and reduce manual investigation.
                  </li>
                </ul>

                <h3>What I Would Improve</h3>
                <p>
                  I would move from reactive exception handling toward proactive operational intelligence by introducing
                  automated stuck-order detection with suggested corrective actions and pre-flight validation for
                  merchant imports and onboarding, reducing manual troubleshooting and UAT bottlenecks.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <OmsTestCaseStudy base={base} />

      <AyurvedaCaseStudy base={base} />

      <section id="work">
        <div className="wrap">
          <p className="eyebrow">Other Experience, Initiatives &amp; AI</p>
          <h2>Additional shipped work &amp; internal tools</h2>
          <p className="lead">
            Nearly three years at HotWax Commerce—from building 20 operational KPI dashboards as an intern to automating
            store setup, Superset updates, and CSV import validation.
          </p>
          <div className="tl">
            <div>
              <strong>Product Associate</strong> <small>· Aug 2024 – Nov 2026</small>
              <br />
              Enterprise OMS implementation, Superset MCP bulk automation, AI CSV import requirements, Store Launcher,
              and peak-season readiness.
            </div>
            <div>
              <strong>Product Associate Intern</strong> <small>· Feb 2024 – Jul 2024</small>
              <br />
              Built and maintained 20 operational KPI dashboards using Apache Superset (Tathya); analysed ~90 days of
              Slack and call history to write 20+ GitBook troubleshooting guides; supported UAT and the UCG sprint.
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
                </article>
              );
            })}
          </div>

          <div className="grid-2" style={{ marginTop: 18 }}>
            <article className="card" id="store-launcher">
              <span className="tag c">Product Initiative</span>
              <h3>Store Launcher: Why automate store setup?</h3>
              <div className="big">3 hrs → 15 min</div>
              <dl>
                <dt>Problem &amp; alternatives considered</dt>
                <dd>
                  Internal teams spent ~3 hours manually configuring products, categories, and inventory per store.
                  Standardised CSV templates stayed error-prone; a guided Store Launcher workflow cut setup time by
                  ~92% (~3 hours → ~15 minutes).
                </dd>
              </dl>
              <p style={{ marginTop: 14 }}>
                <a className="btn" href="https://github.com/swati1717/store-launcher" target="_blank" rel="noopener noreferrer">
                  View on GitHub ↗
                </a>
              </p>
            </article>

            <article className="card demo">
              <span className="tag c">AI Feature Demo · Requirements &amp; Delivery</span>
              <h3>AI CSV Import Checker (30 min → 10 sec)</h3>
              <p>
                Defined requirements for a one-click AI check that flags missing SKUs or blank quantities before import:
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
          <p className="eyebrow">Independent Product Hypotheses · No Primary User Research</p>
          <h2>How I break down consumer products</h2>
          <p className="lead">
            Independent product analyses and proposed hypotheses (not backed by internal company data or primary user
            research), structured around user friction, RICE bets, metrics, and trade-offs.
          </p>

          <div className="teardown-tabs" role="tablist" aria-label="Consumer product teardowns">
            {CASE_STUDIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={activeCase.id === c.id}
                onClick={() => setActiveCaseId(c.id)}
              >
                {c.title}
              </button>
            ))}
          </div>

          <article className="card" role="tabpanel">
            <span className="tag">Independent Hypothesis</span>
            <h3>{activeCase.title}: {activeCase.subtitle}</h3>
            <div className="cs-grid">
              <div className="cs-box">
                <h4>Context &amp; Core Problem</h4>
                <p>{activeCase.context}</p>
              </div>
              <div className="cs-box">
                <h4>Target Users &amp; Friction</h4>
                <ul className="cs-list">
                  {activeCase.usersAndPain.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="cs-box">
                <h4>Proposed Solution (RICE Lens)</h4>
                <p>{activeCase.opportunity}</p>
              </div>
              <div className="cs-box">
                <h4>Success &amp; Guardrail Metrics</h4>
                <ul className="cs-list">
                  {activeCase.metrics.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="note" style={{ marginBottom: 0 }}>
              <strong>Key Trade-offs &amp; Risks:</strong> {activeCase.tradeoffs}
            </p>
          </article>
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
