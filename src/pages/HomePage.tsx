import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Lock,
  Phone,
  Search,
} from 'lucide-react';
import Layout from '../components/Layout';
import DocumentModal from '../components/DocumentModal';
import { CERTIFICATE_OPTIONS, FAQ_ITEMS, RECEIVING_OPTIONS } from '../mockData';
import type { CertificateOption, CertificateType } from '../types';
import certificateFanImg from '../assets/illustrations/Certificate_Fan.png';
import psaLogoImg from '../assets/branding/psa-logo.png';
import birthIllustration from '../assets/illustrations/birth-certificate.svg';
import marriageIllustration from '../assets/illustrations/marriage-certificate.svg';
import deathIllustration from '../assets/illustrations/death-certificate.svg';
import cenomarIllustration from '../assets/illustrations/cenomar.svg';
import cenodeathIllustration from '../assets/illustrations/cenodeath.svg';
import qrphLogo from '../assets/payments/qrph.png';
import cardLogo from '../assets/payments/card.png';
import gcashLogo from '../assets/payments/gcash.png';
import mayaLogo from '../assets/payments/maya.png';
import sevenElevenLogo from '../assets/payments/7-eleven.png';
import bancnetLogo from '../assets/payments/bancnet.png';
import dragonpayLogo from '../assets/payments/dragonpay.png';

const PAYMENT_CHANNELS = [
  { name: 'QR Ph', src: qrphLogo },
  { name: 'Visa and Mastercard', src: cardLogo },
  { name: 'GCash', src: gcashLogo },
  { name: 'Maya', src: mayaLogo },
  { name: '7-Eleven', src: sevenElevenLogo },
  { name: 'BancNet', src: bancnetLogo },
  { name: 'Dragonpay', src: dragonpayLogo },
] as const;

const CERTIFICATE_ILLUSTRATIONS: Record<CertificateType, string> = {
  birth: birthIllustration,
  marriage: marriageIllustration,
  death: deathIllustration,
  cenomar: cenomarIllustration,
  cenodeath: cenodeathIllustration,
};

const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Select your document',
    description:
      'Choose the PSA certificate you need, confirm eligibility, and pick a receiving option.',
  },
  {
    number: 2,
    title: 'Complete your information',
    description:
      'Fill out clearly marked required fields for the certificate owner and delivery details.',
  },
  {
    number: 3,
    title: 'Review and pay',
    description:
      'Check every detail, edit any step if needed, and pay via GCash, Maya, Card, or Cash OTC.',
  },
  {
    number: 4,
    title: 'Track and receive',
    description:
      'Monitor your Reference Number online until your PSA certificate is delivered or ready.',
  },
];

export default function HomePage() {
  const { hash, key } = useLocation();
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateOption | null>(null);
  const [modalTrigger, setModalTrigger] = useState<HTMLElement | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      element.focus({ preventScroll: true });
    }
  }, [hash, key]);

  const previewFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <Layout headerVariant="hero">
      {/* 1. Hero Section — Figma parity with accessible #426E0A text backing, organic waves & reserved artwork column */}
      <section className="relative overflow-hidden bg-gradient-to-b from-hero-green-start to-hero-green-end text-text-on-dark">
        {/* Sweeping organic translucent shapes rendered beneath protective text scrim */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Large lower-left to bottom-right rounded diagonal hill */}
          <path
            d="M125 520 C 210 285, 360 125, 560 135 C 780 145, 1080 315, 1345 520 Z"
            fill="#FFFFFF"
            fillOpacity="0.14"
          />
          {/* Larger soft oval dome in the upper-right tilted clockwise */}
          <ellipse
            cx="1095"
            cy="115"
            rx="245"
            ry="135"
            transform="rotate(12 1095 115)"
            fill="#FFFFFF"
            fillOpacity="0.14"
          />
        </svg>

        {/* Protective dark backing across full text footprint (solid on mobile, gradient fade on desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-text-backing/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-hero-text-backing/95 lg:via-hero-text-backing/85 lg:to-transparent"
        />

        <div className="relative mx-auto max-w-site px-4 pt-14 sm:px-6 md:pt-20 lg:pt-24">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px]">
            <div className="relative z-10 pb-14 md:pb-20 lg:pb-24">
              <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-text-on-dark sm:text-5xl lg:text-[60px] lg:leading-[66px]">
                Request a PSA certificate online
              </h1>

              <p className="mt-4 max-w-xl text-lg font-medium leading-7 text-text-on-dark sm:text-2xl sm:leading-8">
                Order a{' '}
                <Link
                  to="/order?doc=birth"
                  className="focus-on-dark rounded underline decoration-white/80 underline-offset-4 transition-opacity hover:decoration-white hover:opacity-90"
                >
                  Birth
                </Link>
                ,{' '}
                <Link
                  to="/order?doc=marriage"
                  className="focus-on-dark rounded underline decoration-white/80 underline-offset-4 transition-opacity hover:decoration-white hover:opacity-90"
                >
                  Marriage
                </Link>
                ,{' '}
                <Link
                  to="/order?doc=death"
                  className="focus-on-dark rounded underline decoration-white/80 underline-offset-4 transition-opacity hover:decoration-white hover:opacity-90"
                >
                  Death
                </Link>
                ,{' '}
                <Link
                  to="/order?doc=cenomar"
                  className="focus-on-dark rounded underline decoration-white/80 underline-offset-4 transition-opacity hover:decoration-white hover:opacity-90"
                >
                  CENOMAR
                </Link>
                , or{' '}
                <Link
                  to="/order?doc=cenodeath"
                  className="focus-on-dark rounded underline decoration-white/80 underline-offset-4 transition-opacity hover:decoration-white hover:opacity-90"
                >
                  CENODEATH
                </Link>{' '}
                certificate for home delivery, branch pickup, or digital access.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/order"
                  className="focus-on-dark inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-white bg-action-primary px-6 py-3.5 text-base font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
                >
                  <span>Start a new request</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>

                <Link
                  to="/track"
                  className="focus-on-dark inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/80 bg-surface-card px-6 py-3.5 text-base font-semibold text-action-primary transition-colors hover:bg-surface-tint"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Track an application</span>
                </Link>
              </div>
            </div>

            {/* Dedicated right column for certificate fan artwork (cropped cleanly at bottom, never covers text) */}
            <div className="hidden self-end lg:block" aria-hidden="true">
              <img
                src={certificateFanImg}
                alt=""
                className="-mb-6 ml-auto w-full max-w-[480px] select-none drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Before You Start — Open white readiness strip (Figma parity) */}
      <section
        id="before-you-start"
        tabIndex={-1}
        className="scroll-mt-20 border-b border-border-subtle bg-surface-page py-12 focus:outline-none md:py-20"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Before you start
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Check these details before beginning your PSA request.
            </p>
          </div>

          <div className="mt-10 grid gap-8 text-center md:mt-12 md:grid-cols-3 md:gap-10">
            <div>
              <p className="font-heading text-[28px] font-bold leading-9 text-brand-green md:text-[40px] md:leading-[48px]">
                18+ and authorized
              </p>
              <p className="mt-2 text-base font-semibold text-text-primary">Who may request</p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-text-secondary">
                Document owner, immediate family, or authorized representative with 1 valid ID.
              </p>
            </div>

            <div>
              <p className="font-heading text-[28px] font-bold leading-9 text-brand-green md:text-[40px] md:leading-[48px]">
                From ₱300.00
              </p>
              <p className="mt-2 text-base font-semibold text-text-primary">What it costs</p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-text-secondary">
                Pickup from ₱300.00, delivery/e-certificate from ₱365.00.
              </p>
            </div>

            <div>
              <p className="font-heading text-[28px] font-bold leading-9 text-brand-green md:text-[40px] md:leading-[48px]">
                3–8 working days
              </p>
              <p className="mt-2 text-base font-semibold text-text-primary">Processing time</p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-text-secondary">
                Estimated delivery after PSA releases your record; manual review may take longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Choose a Document — Pale green tint + 5 illustrated cards (3 top, 2 centered bottom) */}
      <section
        id="documents"
        tabIndex={-1}
        className="scroll-mt-20 border-b border-border-subtle bg-surface-tint py-12 focus:outline-none md:py-20"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Choose a document
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Select a document to view its requirements and available fulfillment options.
            </p>
          </div>

          <div className="mx-auto mt-10 flex max-w-[1140px] flex-wrap justify-center gap-6 md:mt-12 lg:gap-10">
            {CERTIFICATE_OPTIONS.map((cert) => (
              <article
                key={cert.id}
                className="relative flex w-full flex-col justify-between overflow-hidden rounded-xl border-2 border-border-brand bg-surface-card p-6 sm:w-[calc(50%-12px)] lg:w-[340px]"
              >
                <div className="pr-24 sm:pr-28">
                  <h3 className="font-heading text-[22px] font-bold uppercase leading-7 text-text-primary md:text-2xl">
                    {cert.name}
                  </h3>
                  <dl className="mt-2 space-y-0.5 text-xs">
                    <div className="flex gap-1">
                      <dt className="text-text-secondary">Branch pickup:</dt>
                      <dd className="font-semibold text-text-primary">₱{cert.pickupFee}.00</dd>
                    </div>
                    <div className="flex gap-1">
                      <dt className="text-text-secondary">Home delivery:</dt>
                      <dd className="font-semibold text-text-primary">₱{cert.deliveryFee}.00</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {cert.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex w-[148px] flex-col gap-2.5">
                  <Link
                    to={`/order?doc=${cert.id}`}
                    aria-label={`Request ${cert.name}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-4 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
                  >
                    Request
                  </Link>
                  <button
                    type="button"
                    aria-label={`View details for ${cert.name}`}
                    onClick={(event) => {
                      setModalTrigger(event.currentTarget);
                      setSelectedCertificate(cert);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
                  >
                    View Details
                  </button>
                </div>

                <img
                  src={CERTIFICATE_ILLUSTRATIONS[cert.id]}
                  alt=""
                  className="pointer-events-none absolute -bottom-3 right-3 w-28 rotate-3 select-none rounded shadow-artwork sm:w-32"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Receiving Options — Figma parity (02_homepage_receiving-options-frame.png) */}
      <section
        id="receiving"
        tabIndex={-1}
        className="scroll-mt-20 border-b border-border-subtle bg-surface-page py-12 focus:outline-none md:py-20"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Receiving options
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Compare availability, timing, cost, and responsibilities.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl md:mt-12">
            <p className="mb-2 text-xs font-medium text-text-secondary md:hidden">
              Scroll horizontally to view all comparison columns.
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-label="Receiving options comparison table"
              className="overflow-x-auto rounded-xl border border-border-subtle bg-surface-card"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-base">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    <th scope="col" className="px-6 py-4">
                      Option
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Typical Time
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Availability
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Important Detail
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {RECEIVING_OPTIONS.map((option) => (
                    <tr
                      key={option.id}
                      className={
                        option.id === 'international' ? 'bg-status-warning-bg' : 'bg-surface-card'
                      }
                    >
                      <th scope="row" className="px-6 py-4 text-sm font-semibold text-text-primary">
                        {option.label}
                      </th>
                      <td className="px-6 py-4 text-sm text-text-secondary">{option.typicalTime}</td>
                      <td className="px-6 py-4 text-sm text-text-secondary">
                        {option.availability}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {option.id === 'international' ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-status-warning-text">
                            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{option.importantDetail}</span>
                          </span>
                        ) : (
                          <span className="text-text-secondary">{option.importantDetail}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300 bg-status-warning-bg p-4 text-sm text-status-warning-text">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">Ordering from outside the Philippines?</p>
                <p className="mt-0.5 leading-relaxed">
                  International courier shipping is <strong>not included</strong> in PSAHelpline
                  checkout fees. You must book and pay for your own international courier (such as
                  DHL, FedEx, or LBC) to pick up and ship your certificate abroad.
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/order"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-action-primary underline underline-offset-4 hover:text-action-primary-hover"
              >
                <span>Ready to continue? Start a request</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works — Open numbered process steps + visible delay qualifier */}
      <section className="border-b border-border-subtle bg-surface-subtle py-12 md:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              How it works
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Request your PSA certificate in four straightforward steps.
            </p>
          </div>

          <ol className="mx-auto mt-10 grid max-w-5xl gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li key={item.number} className="flex flex-col items-start">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-action-primary font-heading text-base font-bold text-text-on-dark">
                  {item.number}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-10 max-w-5xl rounded-xl border border-border-brand bg-status-info-bg p-4 text-sm text-status-info-text">
            <p className="leading-relaxed">
              <strong className="font-semibold">Processing &amp; delay notice:</strong> Some
              requests require identity verification or additional manual review by the PSA (for
              example, late registrations, blurred records, or national holidays), which can delay
              PSA document release before your chosen delivery or pickup timeline (such as 3–8
              working days for home delivery) begins.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Authorized and Secure — Concise, attributable PSA partner & privacy details */}
      <section className="border-b border-border-subtle bg-surface-page py-12 md:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Authorized and secure
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Know who handles your civil registry request and how your details are protected.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:mt-12 md:grid-cols-2">
            <div className="rounded-xl border border-border-subtle bg-surface-subtle p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-status-success-text"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Authorized PSA service
                  </h3>
                </div>
                <img
                  src={psaLogoImg}
                  alt="Philippine Statistics Authority seal"
                  className="h-10 w-auto shrink-0 object-contain"
                />
              </div>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                PSAHelpline.ph is operated by{' '}
                <a
                  href="https://teleserv.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-action-primary underline-offset-4 hover:text-action-primary-hover hover:underline"
                >
                  Pilipinas Teleserv
                </a>
                , a private service provider officially authorized by the Philippine Statistics
                Authority (PSA) to accept and deliver online civil registry requests.
              </p>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface-subtle p-6">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5 shrink-0 text-action-primary" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-text-primary">
                  Your information is protected
                </h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Identity checks and valid government ID requirements help ensure sensitive civil
                registry certificates are released only to eligible owners and authorized
                requesters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview — Pale green tint + full-width accessible accordion */}
      <section
        id="faqs"
        tabIndex={-1}
        className="scroll-mt-20 border-b border-border-subtle bg-surface-tint py-12 focus:outline-none md:py-20"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Quick answers about fees, cash payments, delivery timelines, and international orders.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl md:mt-12">
            <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-card">
              {previewFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const triggerId = `home-faq-trigger-${faq.id}`;
                const panelId = `home-faq-panel-${faq.id}`;
                return (
                  <div key={faq.id}>
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-text-primary transition-colors hover:bg-surface-tint"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-text-secondary transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      hidden={!isOpen}
                      className="px-6 pb-5 text-base leading-6 text-text-secondary"
                    >
                      {faq.answer}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <Link
                to="/faqs"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-action-primary underline underline-offset-4 hover:text-action-primary-hover"
              >
                <span>View all FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Need Help? — Clean white support entry points */}
      <section
        id="need-help"
        tabIndex={-1}
        className="scroll-mt-20 bg-surface-page py-12 focus:outline-none md:py-20"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-[28px] font-bold uppercase leading-9 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
              Need help?
            </h2>
            <p className="mt-2 text-base font-medium text-text-secondary md:text-lg">
              Check your order status, call customer support, or browse the Help Center.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:mt-12 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-subtle p-6">
              <div>
                <Search className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  Track application
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  View the current processing or delivery stage of your PSA request using your
                  Reference Number.
                </p>
              </div>
              <Link
                to="/track"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-4 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
              >
                Check status
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-subtle p-6">
              <div>
                <Phone className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  Contact support
                </h3>
                <p className="mt-1.5 text-base font-semibold text-text-primary">(02) 8737-1111</p>
                <p className="mt-1 text-sm text-text-secondary">
                  Monday to Saturday, 8:00 AM – 5:00 PM
                </p>
              </div>
              <a
                href="tel:+63287371111"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
              >
                Call hotline
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-subtle p-6">
              <div>
                <HelpCircle className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  Visit Help Center
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  Search detailed guides on payments, delivery delays, valid IDs, and international
                  requests.
                </p>
              </div>
              <Link
                to="/faqs"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
              >
                Open Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Convenient Payment Options */}
      <section className="border-t border-border-subtle bg-surface-page py-12 md:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-xl font-bold tracking-tight text-text-primary md:text-2xl">
              Convenient Payment Options
            </h2>
            <p className="mt-1.5 text-sm font-medium text-text-secondary md:text-base">
              Securely pay using your preferred channel
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {PAYMENT_CHANNELS.map((channel) => (
              <li
                key={channel.name}
                className="flex h-12 items-center justify-center rounded-xl border border-border-subtle bg-surface-card px-3 py-1.5"
              >
                <img
                  src={channel.src}
                  alt={channel.name}
                  className="h-8 w-auto object-contain sm:h-9"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DocumentModal
        certificate={selectedCertificate}
        triggerElement={modalTrigger}
        onClose={() => setSelectedCertificate(null)}
      />
    </Layout>
  );
}
