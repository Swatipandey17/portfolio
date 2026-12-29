import { useState } from 'react';
import { AYURVEDA_PROJECT } from '../data/portfolioData';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Open & Language',
    detail: 'Patients browse fees, timings, and doctor credentials with zero login in Hindi or English.',
  },
  {
    step: '02',
    title: 'Pick Mode & Slot',
    detail: 'Choose Chat (₹100), Voice (₹100), or Video (₹150) with name-only booking (age removed, phone optional) or family proxy booking.',
  },
  {
    step: '03',
    title: 'QR & Screenshot',
    detail: 'Pay via GPay, PhonePe, or Paytm on a privacy-preserving QR code and upload the payment screenshot.',
  },
  {
    step: '04',
    title: 'Doctor Alert',
    detail: 'Doctor admin dashboard receives an unread notification with the booking marked "Verification Pending".',
  },
  {
    step: '05',
    title: '15-Min Confirm',
    detail: 'Doctor verifies the screenshot and confirms in 1 click—never exposing a personal phone or UPI number.',
  },
  {
    step: '06',
    title: 'Consult & Rx',
    detail: 'Private chat/audio/video room opens 15 mins before the slot, followed by a saved digital prescription.',
  },
];

export default function AyurvedaCaseStudy({ base }) {
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="ayurveda-platform" className="cs">
      <div className="wrap">
        <p className="eyebrow">0-to-1 Product Case Study · Live Digital Clinic · AI-Assisted Build</p>
        <h2>{AYURVEDA_PROJECT.title}</h2>
        <p className="lead">
          A live, zero-commission digital clinic for Dr. Rajnish Pandey—designed from direct doctor discovery
          interviews to make online Ayurveda care accessible for elderly (70+) patients and semi-urban families.
        </p>

        <div className="card">
          <div className="meta-strip" style={{ marginTop: 0 }}>
            <div>
              <small>My Role &amp; Ownership</small>
              <span>0-to-1 Product Builder · Discovery, UX &amp; Delivery</span>
            </div>
            <div>
              <small>Domain</small>
              <span>Healthtech · B2C · Direct-to-Clinic</span>
            </div>
            <div>
              <small>Focus</small>
              <span>Elderly Accessibility · Bilingual UX · Voice Assistance</span>
            </div>
          </div>

          <span className="tag c">Direct Clinic · Zero App Install</span>
          <div className="big">₹100 / ₹150 · 0% Commission</div>
          <p style={{ color: 'var(--mute)', marginTop: 0 }}>
            Chat (₹100), Voice (₹100), and Video (₹150) consultations—built in Hindi &amp; English with voice-guided
            booking.
          </p>

          <div className="cs-summary-row">
            <div className="cs-box">
              <h4>Doctor Discovery &amp; Problem</h4>
              <p>
                Discussed actual patient demographics with Dr. Rajnish Pandey: 70+ elderly &amp; semi-urban users
                struggled with English apps, typing, and installs, while the doctor needed phone/UPI privacy.
              </p>
            </div>
            <div className="cs-box">
              <h4>Voice &amp; UX Solution</h4>
              <p>
                Zero-login browsing, 100% Hindi/English toggle, Hindi Voice Assistant (आवाज़ सहायक) with speed control,
                and privacy-first UPI QR booking.
              </p>
            </div>
            <div className="cs-box">
              <h4>Outcome</h4>
              <p>
                Live 0-to-1 consultation platform focused on elderly accessibility, transparent low-cost pricing, and
                doctor privacy.
              </p>
            </div>
          </div>

          <div className="btns" style={{ margin: '14px 0 6px' }}>
            <a className="btn p" href={AYURVEDA_PROJECT.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit Live Website ↗
            </a>
            <a className="btn" href={AYURVEDA_PROJECT.githubUrl} target="_blank" rel="noopener noreferrer">
              View on GitHub ↗
            </a>
            <a
              className="btn"
              href={`${base}${AYURVEDA_PROJECT.guidePdf}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              How It Works (PDF Guide) ↗
            </a>
            <button
              className="read-more-btn"
              style={{ marginTop: 0 }}
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? 'Show less ↑' : 'Read full case study →'}
            </button>
          </div>

          {expanded && (
            <div className="cs-detail">
              <h3>The Context &amp; Doctor Discovery — Understanding the real users</h3>
              <p>
                Before designing screens, I discussed the clinic’s actual patient base and daily workflow with{' '}
                <strong>Dr. Rajnish Pandey</strong>. Unlike urban tech-savvy users on marketplace apps, his patients
                include <strong>70+ elderly individuals, semi-urban/rural families, and city-based children booking
                for parents</strong>—while the doctor needed to avoid exposing his personal phone number to constant
                unscheduled calls.
              </p>

              <h3>The Problem — Why traditional consultation apps failed these users</h3>
              <div className="steps-3">
                <div className="step-card">
                  <strong>01 · Accessibility</strong>
                  <h4>Language &amp; Typing Barriers</h4>
                  <p>
                    Small fonts, English-heavy forms, and multi-field registration (age, phone, history) blocked
                    elderly users from completing bookings.
                  </p>
                </div>
                <div className="step-card">
                  <strong>02 · Drop-off</strong>
                  <h4>App Installs &amp; Gateway Friction</h4>
                  <p>
                    Forcing app downloads, mandatory sign-up before seeing fees, and card/netbanking failures caused
                    avoidable abandonment on ₹100–₹150 tickets.
                  </p>
                </div>
                <div className="step-card">
                  <strong>03 · Privacy</strong>
                  <h4>Doctor Phone Exposure</h4>
                  <p>
                    Sharing personal WhatsApp or UPI numbers led to repeated off-hour calls and lacked structured slot
                    and prescription tracking.
                  </p>
                </div>
              </div>

              <h3>Product Thinking — Simplify for patients, protect the doctor</h3>
              <div className="steps-3">
                <div className="step-card">
                  <strong>01 — DISCOVER</strong>
                  <h4>Map real user constraints</h4>
                  <p>
                    Identified from doctor interviews that 70+ patients need voice guidance, large tap targets, and
                    family-assisted booking.
                  </p>
                </div>
                <div className="step-card">
                  <strong>02 — SIMPLIFY</strong>
                  <h4>Strip every unnecessary field</h4>
                  <p>
                    Enabled zero-login browsing, removed age, made mobile optional, and added a 1-click Hindi/English
                    switch plus Voice Assistant (आवाज़ सहायक).
                  </p>
                </div>
                <div className="step-card">
                  <strong>03 — PROTECT</strong>
                  <h4>Privacy-first QR &amp; SLA</h4>
                  <p>
                    Replaced direct phone/UPI sharing with QR payment + screenshot upload and a transparent 15-minute
                    manual verification rule.
                  </p>
                </div>
              </div>

              <h3>End-to-End Booking Flow — How it works (click a stage)</h3>
              <div className="wf-steps" role="group" aria-label="Ayurveda booking flow stages">
                {JOURNEY_STEPS.map((w, idx) => (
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
                  Step {JOURNEY_STEPS[activeStep].step} · {JOURNEY_STEPS[activeStep].title}:
                </strong>{' '}
                {JOURNEY_STEPS[activeStep].detail}
              </div>

              <h3>Why This Is Better Than Traditional Consultation Websites</h3>
              <div className="ba-grid">
                <div className="ba-card">
                  <h4>Traditional Consultation Apps</h4>
                  <ul className="cs-list">
                    <li>₹500–₹1,500+ fees plus heavy marketplace commissions</li>
                    <li>Separate app install required, with ads &amp; competing doctors</li>
                    <li>Small text, long medical forms, and English-only or mixed UI</li>
                    <li>Card/netbanking failures or personal phone numbers exposed</li>
                    <li>Different doctor each visit; scattered medical history</li>
                  </ul>
                </div>
                <div className="ba-card after">
                  <h4>Dr. Rajnish Pandey Digital Clinic</h4>
                  <ul className="cs-list">
                    <li>Transparent ₹100 (Chat/Voice) &amp; ₹150 (Video), 0% commission</li>
                    <li>Opens directly in any mobile/desktop browser—zero app install</li>
                    <li>100% Hindi/English UI + Voice Assistant (आवाज़ सहायक) for 70+ users</li>
                    <li>Privacy-first QR payment + 15-min manual verification rule</li>
                    <li>Direct continuity with Dr. Rajnish Pandey &amp; saved digital Rx</li>
                  </ul>
                </div>
              </div>

              <h3>What I Would Measure Post-Launch &amp; Learnings</h3>
              <ul className="cs-list">
                <li>
                  <strong>Metrics to track:</strong> Booking conversion rate, payment verification SLA (&lt;15m),
                  appointment completion rate, cancellation rate, and repeat consultation rate.
                </li>
                <li>
                  <strong>Key learning:</strong> Talking to the doctor about his actual patients revealed that
                  accessibility (Hindi voice assistance, zero-login browsing, removing unnecessary form fields) drives
                  more real-world adoption than adding complex technical features.
                </li>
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
