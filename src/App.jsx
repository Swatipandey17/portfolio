import { useEffect, useState } from 'react';
import {
  CASE_STUDIES,
  CATALOG_SKUS,
  EMAIL,
  SAMPLE_IMPORT_ROWS,
  SKILLS,
  STATS,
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
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const importIssues = checkedImport
    ? SAMPLE_IMPORT_ROWS.map((row) => ({ ...row, issue: getRowIssue(row) }))
    : [];
  const foundIssues = importIssues.filter((r) => r.issue);

  return (
    <>
      <nav aria-label="Main">
        <div className="wrap">
          <b>Swati Pandey</b>
          <a href="#work">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#ai">AI</a>
          <a href="#thinking">Projects</a>
          <a href="#initiative">Initiative</a>
          <a href="#cases">Case studies</a>
          <a href="#contact">Contact</a>
          <button
            className="theme-btn"
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setIsDark((prev) => !prev)}
          >
            {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>

      <header className="wrap hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Product Associate · Open to APM, Product Owner and Product Analyst roles</p>
            <h1>
              Turning complex workflows into <em>better product experiences.</em>
            </h1>
            <p className="role">Swati Pandey · Product Associate, HotWax Commerce</p>
            <p className="lead" style={{ margin: 0 }}>
              Nearly three years across B2B SaaS, e-commerce order management and product analytics. I turn customer and
              operational problems into requirements, work with engineers to ship, and measure what changed.
            </p>
            <div className="btns">
              <a className="btn p" href="#work">
                Explore my work
              </a>
              <a className="btn" href="#cases">
                View case studies
              </a>
              <a className="btn" href={`mailto:${EMAIL}?subject=R%C3%A9sum%C3%A9%20request`}>
                Request résumé
              </a>
              <a className="btn" href="#contact">
                Let’s connect
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <img src={`${base}images/hero-portrait.jpg`} alt="Swati Pandey portrait" />
          </figure>
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.metric}>
              <strong>{s.metric}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </header>

      <section id="work">
        <div className="wrap">
          <p className="eyebrow">Experience</p>
          <h2>From Product Associate Intern to Product Associate</h2>
          <p className="lead">
            My journey at HotWax Commerce, from client tickets and documentation to enterprise delivery and shipped
            features.
          </p>
          <div className="tl">
            <div>
              <strong>Product Associate</strong> <small>· Aug 2024 – Nov 2026</small>
              <br />
              Enterprise OMS implementation, product analytics, AI-assisted tooling, peak-season readiness.
            </div>
            <div>
              <strong>Product Associate Intern</strong> <small>· Feb 2024 – Jul 2024</small>
              <br />
              Analysed ~90 days of Slack and call history to find recurring issues; wrote 20+ GitBook troubleshooting guides
              (context, steps, resolution, customer reply, escalation contact); built reusable response templates;
              supported the UCG sprint.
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
          <p className="note">
            Client names, internal screenshots and proprietary implementation details are intentionally left out.
            Walkthroughs are available in interviews.
          </p>
        </div>
      </section>

      <section id="oms-test" className="cs">
        <div className="wrap">
          <p className="eyebrow">Experience · Case study</p>
          <h2>OMS-Test: validating an order flow migration</h2>
          <p className="lead">
            An internal HotWax Commerce capability. This is a sanitised, high-level account. No source code, screenshots,
            schemas or client details are shown.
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

          <h3>Overview</h3>
          <p>
            HotWax Commerce was rewriting its order-flow functionality from Apache OFBiz to Moqui. OMS-Test is the
            service-based and SQL-based validation capability that helped check the new implementation. It is an
            internal capability, not a public product.
          </p>
          <h3>Context</h3>
          <p>
            During the transition, order data and workflows had to keep producing the expected results, and the data
            mapping between Shopify and the OMS had to stay correct.
          </p>
          <h3>The problem</h3>
          <ul>
            <li>Order-flow verification was manual and took about four days.</li>
            <li>Shopify-to-OMS mappings, order reconciliation and database consistency all needed checking.</li>
            <li>The checks repeated through implementation and testing, so feedback arrived late.</li>
          </ul>
          <h3>The solution</h3>
          <p>
            A framework that validates in a systematic, repeatable way: Shopify and OMS data mappings, order
            reconciliation, database consistency, critical order-flow behaviour, and the accuracy of the new
            implementation.
          </p>
          <h3>How it works (conceptual)</h3>
          <div className="flow">
            <div>Order flow migration</div>
            <div>Shopify and OMS data</div>
            <div>Validation framework</div>
            <div>Mapping and reconciliation checks</div>
            <div>Database consistency checks</div>
            <div>Validation results</div>
          </div>
          <p style={{ color: 'var(--mute)', fontSize: 13 }}>
            Conceptual illustration only. It does not represent proprietary architecture.
          </p>
          <h3>My product contribution</h3>
          <p>I owned this project end to end, from defining the problem to delivering the validation framework.</p>
          <ul>
            <li>Defined the validation problem in the OFBiz-to-Moqui order-flow migration.</li>
            <li>Worked out the business and technical requirements, and what needed to be validated.</li>
            <li>Worked with engineering and testing teams to build and run the checks.</li>
            <li>Delivered the framework and drove the verification time from about four days to about 30 minutes.</li>
          </ul>
          <p className="note">
            [Edit: add specifics, such as the checks you defined, tools you used, who you worked with and what you
            built yourself.]
          </p>
          <h3>Cross-functional collaboration</h3>
          <p>
            Worked with engineering and testing teams. [Edit: add roles, how often you met, how you handled
            disagreements.]
          </p>
          <h3>Impact</h3>
          <p>
            Faster validation cycles, less repetitive manual checking, quicker feedback during implementation, more
            systematic data consistency checks, and better efficiency for the teams involved in the migration. No
            accuracy, coverage or financial figures are claimed.
          </p>
          <h3>Learnings</h3>
          <p>
            Validation is a product capability in its own right: when a system is being rebuilt, a repeatable way to
            prove it still behaves correctly speeds up everything else. [Edit: add your own personal learnings.]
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

      <section id="skills">
        <div className="wrap">
          <p className="eyebrow">Skills in practice</p>
          <h2>Skills backed by real work</h2>
          <p className="lead">Each skill is tied to something I used it for.</p>
          <div className="grid">
            {SKILLS.map((s) => (
              <article className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.items}</p>
                <p style={{ color: 'var(--mute)' }}>{s.proof}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ai">
        <div className="wrap">
          <p className="eyebrow">AI in my product work</p>
          <h2>I ship AI features and use AI to work faster.</h2>
          <p className="lead">
            Not an AI engineer, but a product person who spots where AI removes real operational effort and takes it to
            production.
          </p>
          <div className="grid">
            <article className="card">
              <div className="big">30 min → 10 sec</div>
              <h3>AI import checker</h3>
              <p>
                Flags problems in CSV imports before they cause failures, such as an order that references a missing
                product.
              </p>
            </article>
            <article className="card">
              <div className="big">1–2 days → 10 min</div>
              <h3>Superset MCP</h3>
              <p>
                Bulk-updated queries, roles and alerts through an MCP connection instead of editing each one by hand.
              </p>
            </article>
            <article className="card">
              <h3>Daily AI workflow</h3>
              <p>
                Claude and Antigravity for drafting PRDs, analysing data and prototyping, always with human review of the
                output.
              </p>
            </article>
          </div>
          <article className="card demo" style={{ marginTop: 18 }}>
            <span className="tag c">Interactive demo</span>
            <h3>Try the import check</h3>
            <p>
              A simplified simulation with made-up sample data. It shows the experience, not the production model or any
              client data.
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

      <section id="thinking">
        <div className="wrap">
          <p className="eyebrow">Product projects</p>
          <h2>I don’t just analyse products. I think about building them.</h2>
          <p className="lead">
            Two product initiatives and two AI concepts, with the problem and the decision logic laid out. Concepts are
            labelled as such.
          </p>
          <div className="grid">
            <article className="card">
              <span className="tag c">Product initiative</span>
              <h3>Store Launcher</h3>
              <div className="big">3 hrs → 15 min</div>
              <p>
                Adds products, categories, inventory and other required data to an existing store, replacing repetitive
                manual setup for internal teams and clients. That is roughly a 92% cut in setup time.
              </p>
              <dl>
                <dt>Problem</dt>
                <dd>Store data setup was slow, manual and repetitive.</dd>
                <dt>My role</dt>
                <dd>Product initiative: problem framing, workflow and requirements.</dd>
                <dt>Next</dt>
                <dd>README with screenshots and workflow, added before launch.</dd>
              </dl>
              <p style={{ marginTop: 14 }}>
                <a className="btn" href="https://github.com/swati1717/store-launcher" target="_blank" rel="noopener noreferrer">
                  View on GitHub ↗
                </a>
              </p>
            </article>

            <article className="card">
              <span className="tag">Concept · in progress</span>
              <h3>Health Consultation</h3>
              <p>
                A product concept for booking and running health consultations. The full page will cover target users,
                problem statement, hypothesis, prioritisation, core flow, wireframes, success metrics and roadmap.
              </p>
              <dl>
                <dt>Status</dt>
                <dd>Concept or prototype only. No users, launch or medical claims are implied.</dd>
              </dl>
              <p className="note" style={{ marginBottom: 0 }}>
                [Add: user journey, wireframes, metrics]
              </p>
            </article>

            <article className="card">
              <span className="tag">AI concept · e-commerce orders</span>
              <h3>Order Exception Copilot</h3>
              <p>
                An AI assistant that finds orders stuck in the fulfilment flow, explains why, and suggests the next
                action.
              </p>
              <dl>
                <dt>Problem</dt>
                <dd>
                  Teams scan dashboards and tickets by hand to find stuck orders (for example, packed but unshipped for
                  days), then guess at the cause.
                </dd>
                <dt>Hypothesis</dt>
                <dd>
                  Grouping exceptions by cause and recommending a fix will shorten time to resolution and cut repeat
                  tickets.
                </dd>
                <dt>Proposed metrics</dt>
                <dd>Time to detect, time to resolve, share of exceptions auto-categorised correctly, tickets per week.</dd>
                <dt>Builds on</dt>
                <dd>My work on operational dashboards and the AI import checker.</dd>
                <dt>Status</dt>
                <dd>Concept. Not built or shipped.</dd>
              </dl>
            </article>

            <article className="card">
              <span className="tag">AI concept · product discovery</span>
              <h3>Client Signal Miner</h3>
              <p>Turns client tickets and call notes into ranked product opportunities.</p>
              <dl>
                <dt>Problem</dt>
                <dd>
                  Recurring client pain points sit across Slack threads, tickets and calls, so patterns are found late or
                  by whoever remembers.
                </dd>
                <dt>Hypothesis</dt>
                <dd>
                  Clustering issues by theme, frequency and affected clients gives product teams an evidence-based
                  backlog input.
                </dd>
                <dt>Proposed metrics</dt>
                <dd>Share of roadmap items backed by ticket evidence, time to spot a recurring issue, repeat-ticket rate.</dd>
                <dt>Builds on</dt>
                <dd>My analysis of about 90 days of Slack and call history and the troubleshooting guides I wrote.</dd>
                <dt>Status</dt>
                <dd>Concept. Not built or shipped.</dd>
              </dl>
            </article>
          </div>
        </div>
      </section>

      <section id="initiative">
        <div className="wrap">
          <p className="eyebrow">Initiative and leadership</p>
          <h2>Initiative beyond the job description</h2>
          <p className="lead">Where I stepped up without being asked.</p>
          <div className="grid">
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
              <h3>Hacktoberfest and workshops</h3>
              <p>Helped organise Hacktoberfest activities and internal workshops at HotWax Commerce.</p>
              <p className="note">[Add: what you did and one thing you learned about community]</p>
            </article>
            <article className="card">
              <div className="card-media">
                <img
                  src={`${base}images/interview-panel.jpg`}
                  alt="Swati Pandey at an interview panel desk with laptop and notebook"
                  loading="lazy"
                />
              </div>
              <h3>Interviewed 200+ candidates</h3>
              <p>
                Took part in interview panels for product and analyst roles, evaluating problem-solving, communication and
                product thinking. This sharpened my own interview sense, from the other side of the table.
              </p>
            </article>
            <article className="card">
              <div className="card-media">
                <img
                  src={`${base}images/cycle-count.jpg`}
                  alt="Swati Pandey using a barcode scanner to test inventory cycle count workflows"
                  loading="lazy"
                />
              </div>
              <h3>Cycle Count</h3>
              <p>
                Contributed to discovery and delivery of Cycle Count, a new store-manager inventory workflow:
                understanding user workflows, shaping requirements and validating the feature.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="cases">
        <div className="wrap">
          <p className="eyebrow">Product case studies</p>
          <h2>How I analyse products and solve problems</h2>
          <p className="lead">
            Independent product analyses, not employment experience. Proposed improvements are hypotheses, not shipped
            features.
          </p>
          <div className="grid">
            {CASE_STUDIES.map((c) => (
              <article className="card" key={c.title}>
                <span className="tag">Independent analysis</span>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
              </article>
            ))}
          </div>
          <p className="note">
            Each case study follows one structure: context, users, pain points, competitors, opportunity,
            RICE-prioritised solution, success metrics, risks and learnings. Add your notes to expand them.
          </p>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk product.</h2>
          <p className="lead">Open to Associate Product Manager, Product Owner and Product Analyst roles across India.</p>
          <div className="btns" style={{ marginBottom: 0 }}>
            <a className="btn p" href={`mailto:${EMAIL}?subject=Product%20role%20opportunity`}>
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
        <div className="wrap">Swati Pandey · B.Tech Information Technology (AI), Medi-Caps University, Indore · Based in India</div>
      </footer>
    </>
  );
}
