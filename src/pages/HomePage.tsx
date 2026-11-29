import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  FileText,
  HelpCircle,
  Lock,
  Phone,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import Layout from '../components/Layout';
import DocumentModal from '../components/DocumentModal';
import { CERTIFICATE_OPTIONS, FAQ_ITEMS, RECEIVING_OPTIONS } from '../mockData';
import type { CertificateOption } from '../types';

const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Select your document',
    description: 'Choose the PSA certificate you need, confirm eligibility, and pick a receiving option.',
  },
  {
    number: 2,
    title: 'Complete your information',
    description: 'Fill out clearly marked required fields for the certificate owner and delivery details.',
  },
  {
    number: 3,
    title: 'Review and pay',
    description: 'Check every detail, edit any step if needed, and pay via GCash, Maya, Card, or Cash OTC.',
  },
  {
    number: 4,
    title: 'Track and receive',
    description: 'Monitor your Reference Number online until your PSA certificate is delivered or ready.',
  },
];

export default function HomePage() {
  const { hash, key } = useLocation();
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateOption | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash, key]);

  const previewFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <Layout>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Authorized PSA Online Partner · Operated by Pilipinas Teleserv</span>
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Request a PSA certificate online
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Order a Birth, Marriage, Death, CENOMAR, or CENODEATH certificate for home delivery,
              branch pickup, or digital access—with upfront fees and step-by-step tracking.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/order"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                <span>Start a new request</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/track"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <Search className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span>Track an application</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Before You Start */}
      <section id="before-you-start" className="scroll-mt-24 border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Before you start</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Check these essential eligibility, cost, and timing details before beginning your PSA
              request.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xl font-bold text-slate-900">18+ and authorized</p>
              <p className="mt-1 text-sm font-medium text-slate-700">Who may request</p>
              <p className="mt-2 text-sm text-slate-600">
                Request for yourself, immediate family, or as an authorized representative with 1
                valid government ID.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xl font-bold text-slate-900">From ₱300</p>
              <p className="mt-1 text-sm font-medium text-slate-700">What it costs</p>
              <p className="mt-2 text-sm text-slate-600">
                ₱300–₱355 for Branch Pickup · ₱365–₱420 for Home Delivery, E-Certificate, or
                International base processing.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xl font-bold text-slate-900">3–8 working days</p>
              <p className="mt-1 text-sm font-medium text-slate-700">Typical processing time</p>
              <p className="mt-2 text-sm text-slate-600">
                Estimated after PSA releases the document. Late registrations or manual verification
                may take longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Choose a Document */}
      <section id="documents" className="scroll-mt-24 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Choose a document</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Select a PSA civil registry certificate to review its requirements and fees, or start
              your request right away.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATE_OPTIONS.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-blue-700">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      From ₱{cert.pickupFee}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{cert.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cert.description}</p>
                  <p className="mt-3 text-xs font-medium text-slate-500">
                    Home delivery: ₱{cert.deliveryFee}.00 / copy
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <Link
                    to={`/order?doc=${cert.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    <span>Request</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Receiving Options */}
      <section id="receiving" className="scroll-mt-24 border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Receiving options</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Compare availability, typical timelines, and courier responsibilities before starting
              your request.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <th className="px-5 py-3.5">Option</th>
                  <th className="px-5 py-3.5">Typical Time</th>
                  <th className="px-5 py-3.5">Availability</th>
                  <th className="px-5 py-3.5">Important Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {RECEIVING_OPTIONS.map((option) => (
                  <tr
                    key={option.id}
                    className={option.id === 'international' ? 'bg-amber-50/50' : 'bg-white'}
                  >
                    <td className="px-5 py-4 font-semibold text-slate-900">{option.label}</td>
                    <td className="px-5 py-4 text-slate-700">{option.typicalTime}</td>
                    <td className="px-5 py-4 text-slate-700">{option.availability}</td>
                    <td className="px-5 py-4">
                      {option.id === 'international' ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{option.importantDetail}</span>
                        </span>
                      ) : (
                        <span className="text-slate-700">{option.importantDetail}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Ordering from outside the Philippines?</p>
              <p className="mt-0.5 text-amber-800">
                International courier shipping is <strong>not included</strong> in PSAHelpline
                checkout fees. You must book and pay for your own international courier (such as
                DHL, FedEx, or LBC) to pick up and ship your certificate abroad.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/order"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline"
            >
              <span>Ready to continue? Start a request</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">How it works</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Request your PSA certificate in four straightforward steps.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                  {item.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p>
              <strong className="text-slate-900">Processing &amp; delay notice:</strong> Some
              requests require identity verification or additional manual review by the PSA (for
              example, late registrations, blurred records, or national holidays), which may extend
              release times.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Authorized and Secure */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Authorized and secure
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Know who is handling your civil registry request and how your personal details are
              protected.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">Authorized PSA service</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                PSAHelpline.ph is operated by <strong>Pilipinas Teleserv</strong>, a private
                service provider officially authorized by the Philippine Statistics Authority (PSA)
                to accept and deliver online civil registry requests.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">Your information is protected</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Identity checks and valid government ID requirements help ensure sensitive civil
                registry certificates are released only to eligible owners and authorized
                requesters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section id="faqs" className="scroll-mt-24 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Frequently asked questions
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Quick answers about fees, cash payments, delivery timelines, and international
                orders.
              </p>
            </div>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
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
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-600 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-5 pb-4 text-sm leading-relaxed text-slate-600"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Need Help? */}
      <section id="need-help" className="scroll-mt-24 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Need help?</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Check your order status, call customer support, or browse the Help Center.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <Search className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-slate-900">Track application</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  View the current processing or delivery stage of your PSA request using your
                  Reference Number.
                </p>
              </div>
              <Link
                to="/track"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Check status
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <Phone className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-slate-900">Contact support</h3>
                <p className="mt-1.5 text-base font-semibold text-slate-900">(02) 8737-1111</p>
                <p className="mt-1 text-sm text-slate-600">Monday to Saturday, 8:00 AM – 5:00 PM</p>
              </div>
              <a
                href="tel:+63287371111"
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Call hotline
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <HelpCircle className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold text-slate-900">Visit Help Center</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Search detailed guides on payments, delivery delays, valid IDs, and international
                  requests.
                </p>
              </div>
              <Link
                to="/faqs"
                className="mt-5 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Open Help Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DocumentModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </Layout>
  );
}
