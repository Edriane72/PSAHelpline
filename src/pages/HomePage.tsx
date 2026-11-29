import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import DocumentModal from '../components/DocumentModal';
import wordmark from '../assets/branding/psahelpline-logo.svg';
import certificateFan from '../assets/illustrations/Certificate_Fan.png';
import birthIllustration from '../assets/illustrations/birth-certificate.svg';
import marriageIllustration from '../assets/illustrations/marriage-certificate.svg';
import deathIllustration from '../assets/illustrations/death-certificate.svg';
import cenomarIllustration from '../assets/illustrations/cenomar.svg';
import cenodeathIllustration from '../assets/illustrations/cenodeath.svg';
import { CERTIFICATE_OPTIONS, FAQ_ITEMS, RECEIVING_OPTIONS } from '../mockData';
import type { CertificateOption } from '../types';
import HomeHeader from './HomeHeader';
import './homepage.css';

const CERTIFICATE_CARDS: Record<CertificateOption['id'], { illustration: string; description: string }> = {
  birth: {
    illustration: birthIllustration,
    description: 'Official record of birth for school, employment, passport, or government IDs.',
  },
  marriage: {
    illustration: marriageIllustration,
    description: 'Official proof of marriage for spousal benefits, passport updates, or legal filings.',
  },
  death: {
    illustration: deathIllustration,
    description: 'Official record of death for insurance claims, estate settlement, or memorial benefits.',
  },
  cenomar: {
    illustration: cenomarIllustration,
    description: 'Certificate of No Marriage Record confirming you have no registered marriage on file.',
  },
  cenodeath: {
    illustration: cenodeathIllustration,
    description: 'Advisory on Deaths confirming whether a person has a registered death on file.',
  },
};

const pickupFees = CERTIFICATE_OPTIONS.map((certificate) => certificate.pickupFee);
const supportPhone = '(02) 8737-1111';
const supportTel = 'tel:+63287371111';
const supportHours = 'Monday to Saturday, 8:00 AM – 5:00 PM';

const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Select your document',
    description: 'Choose a certificate, check your eligibility, and select a receiving option.',
  },
  {
    number: 2,
    title: 'Enter your details',
    description: 'Provide the certificate owner’s information and your contact and delivery details.',
  },
  {
    number: 3,
    title: 'Review and pay',
    description: 'Check your details, then choose an online or over-the-counter payment method.',
  },
  {
    number: 4,
    title: 'Track and receive',
    description: 'Use your reference number to check delivery or pickup status.',
  },
];

function HomePageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <HomeHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="home-footer">
        <div className="home-container">
          <div className="home-footer-grid">
            <div>
              <Link to="/" className="home-brand">
                <img
                  src={wordmark}
                  className="home-brand-wordmark"
                  alt="PSAHelpline.ph home"
                  width="800"
                  height="134"
                />
              </Link>
              <p>Operated by Pilipinas Teleserv, an authorized PSA service provider.</p>
            </div>
            <nav aria-labelledby="home-footer-links">
              <h2 id="home-footer-links">Quick links</h2>
              <ul role="list">
                <li><Link to="/order">Start a new request</Link></li>
                <li><Link to="/track">Track an application</Link></li>
                <li><Link to="/#receiving">Fees &amp; receiving options</Link></li>
                <li><Link to="/faqs">Help Center &amp; FAQs</Link></li>
              </ul>
            </nav>
            <div>
              <h2>Customer support</h2>
              <a href={supportTel}>{supportPhone}</a>
              <p>{supportHours}</p>
            </div>
          </div>
          <p className="home-footer-disclosure">
            COMP 013 HCI Redesign Prototype. This simulation does not process real personal data
            or payments.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function HomePage() {
  const { hash, key } = useLocation();
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateOption | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.focus({ preventScroll: true });
      element.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
    }
  }, [hash, key]);

  const previewFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <HomePageLayout>
      {/* 1. Hero Section */}
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-container home-hero-content">
          <h1 id="home-title">Request a PSA certificate online</h1>
          <div className="home-hero-copy">
            <p className="home-intro">
              Order a <Link to="/#document-birth">Birth</Link>,{' '}
              <Link to="/#document-marriage">Marriage</Link>,{' '}
              <Link to="/#document-death">Death</Link>,{' '}
              <Link to="/#document-cenomar">CENOMAR</Link>, or{' '}
              <Link to="/#document-cenodeath">CENODEATH</Link> certificate for home delivery,
              branch pickup, or digital access.
            </p>
            <div className="home-hero-actions">
              <Link to="/order" className="home-button home-button-primary">
                <span>Start a new request</span>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link to="/track" className="home-button home-hero-track">
                <Search size={20} aria-hidden="true" />
                <span>Track an application</span>
              </Link>
            </div>
          </div>
          <div className="home-hero-art">
            <img src={certificateFan} alt="" width="1207" height="1234" />
          </div>
        </div>
      </section>

      {/* 2. Before You Start */}
      <section
        id="before-you-start"
        className="home-section home-readiness"
        aria-labelledby="home-readiness-title"
        tabIndex={-1}
      >
        <div className="home-container">
          <h2 id="home-readiness-title">Before you start</h2>
          <p className="home-intro">Check these details before beginning your PSA request.</p>

          <ul className="home-readiness-facts" role="list">
            <li>
              <h3>18+ and authorized</h3>
              <p className="home-fact-label">Who may request</p>
            </li>
            <li>
              <h3>From ₱{Math.min(...pickupFees).toFixed(2)}</h3>
              <p className="home-fact-label">What it costs</p>
            </li>
            <li>
              <h3>3–8 working days</h3>
              <p className="home-fact-label">Typical processing time</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Choose a Document */}
      <section
        id="documents"
        className="home-section home-documents"
        aria-labelledby="home-documents-title"
        tabIndex={-1}
      >
        <div className="home-container">
          <h2 id="home-documents-title">Choose a document</h2>
          <p className="home-intro">
            Select a document to review its requirements, fees, and receiving options.
          </p>

          <div className="home-document-grid">
            {CERTIFICATE_OPTIONS.map((cert) => (
              <article
                key={cert.id}
                id={`document-${cert.id}`}
                className="home-document-card"
                aria-labelledby={`document-title-${cert.id}`}
                tabIndex={-1}
              >
                <div className="home-document-copy">
                  <h3 id={`document-title-${cert.id}`}>{cert.name}</h3>
                  <p className="home-document-price">From ₱{cert.pickupFee.toFixed(2)}</p>
                  <p className="home-document-description">{CERTIFICATE_CARDS[cert.id].description}</p>
                </div>

                <div className="home-document-actions">
                  <Link
                    to={`/order?doc=${cert.id}`}
                    className="home-button home-button-primary"
                    aria-label={`Request ${cert.name}`}
                  >
                    Request
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="home-button home-button-secondary"
                    aria-label={`View details for ${cert.name}`}
                  >
                    View Details
                  </button>
                </div>
                <img src={CERTIFICATE_CARDS[cert.id].illustration} alt="" className="home-document-art" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Receiving Options */}
      <section
        id="receiving"
        className="home-section home-lower"
        aria-labelledby="home-receiving-title"
        tabIndex={-1}
      >
        <div className="home-container">
          <h2 id="home-receiving-title">Receiving options</h2>
          <p id="home-receiving-intro" className="home-intro">
            Compare delivery, pickup, and digital options. Times are estimated after PSA release.
          </p>

          <div className="home-lower-content">
            <p className="home-receiving-hint">Scroll horizontally to see all columns.</p>
            <div
              className="home-receiving-scroll"
              role="region"
              aria-label="Receiving options comparison"
              tabIndex={0}
            >
              <table
                className="home-receiving-table"
                aria-labelledby="home-receiving-title"
                aria-describedby="home-receiving-intro"
              >
                <thead>
                  <tr>
                    <th scope="col">Receiving option</th>
                    <th scope="col">Typical time</th>
                    <th scope="col">Availability</th>
                    <th scope="col">What to know</th>
                  </tr>
                </thead>
                <tbody>
                  {RECEIVING_OPTIONS.map((option) => (
                    <tr key={option.id}>
                      <th scope="row">{option.label}</th>
                      <td>{option.typicalTime.replace(' (PSA release)', '')}</td>
                      <td>{option.availability}</td>
                      <td className={option.id === 'international' ? 'home-receiving-condition' : undefined}>
                        {option.importantDetail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Link to="/order" className="home-button home-button-primary home-lower-action">
            Start a request
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="home-section home-lower home-lower-tint" aria-labelledby="home-process-title">
        <div className="home-container">
          <h2 id="home-process-title">How it works</h2>

          <ol className="home-process-list home-lower-content" role="list">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number}>
                <span className="home-step-number" aria-hidden="true">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="home-notice">
            <p>
              <strong>Processing delays.</strong> Identity verification, manual review of late
              registrations or unclear records, and holidays can extend release times.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Authorized and Secure */}
      <section className="home-section home-lower" aria-labelledby="home-trust-title">
        <div className="home-container">
          <h2 id="home-trust-title">Authorized and secure</h2>

          <div className="home-trust-grid home-lower-content">
            <div>
              <h3>Authorized PSA service</h3>
              <p>
                Pilipinas Teleserv operates PSAHelpline.ph with authorization from the Philippine
                Statistics Authority to accept and deliver online civil registry requests.
              </p>
            </div>
            <div>
              <h3>Identity and eligibility checks</h3>
              <p>
                A valid government ID and identity verification help confirm that certificates go to
                eligible requesters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section
        id="faqs"
        className="home-section home-lower home-lower-tint"
        aria-labelledby="home-faq-title"
        tabIndex={-1}
      >
        <div className="home-container">
          <h2 id="home-faq-title">Frequently asked questions</h2>

          <div className="home-faq-list home-lower-content">
            {previewFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const triggerId = `home-faq-trigger-${faq.id}`;
              const panelId = `home-faq-panel-${faq.id}`;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="home-faq-trigger"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown size={20} aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="home-faq-answer"
                    hidden={!isOpen}
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/faqs" className="home-button home-button-secondary home-lower-action">
            View all FAQs
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 8. Need Help? */}
      <section
        id="need-help"
        className="home-section home-lower"
        aria-labelledby="home-help-title"
        tabIndex={-1}
      >
        <div className="home-container">
          <h2 id="home-help-title">Need help?</h2>

          <div className="home-help-grid home-lower-content">
            <div className="home-help-card">
              <h3>Track application</h3>
              <p>Check your request status with your reference number.</p>
              <Link to="/track" className="home-button home-button-primary">Check status</Link>
            </div>
            <div className="home-help-card">
              <h3>Contact support</h3>
              <p><strong>{supportPhone}</strong><br />{supportHours}</p>
              <a href={supportTel} className="home-button home-button-secondary">Call hotline</a>
            </div>
            <div className="home-help-card">
              <h3>Help Center</h3>
              <p>Find guidance on payments, delivery, valid IDs, and international requests.</p>
              <Link to="/faqs" className="home-button home-button-secondary">Open Help Center</Link>
            </div>
          </div>
        </div>
      </section>

      <DocumentModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </HomePageLayout>
  );
}
