import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileCheck2, Phone, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  header?: ReactNode;
}

export default function Layout({ children, header }: LayoutProps) {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      {header ?? <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700 text-white">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              PSAHelpline<span className="text-blue-700">.ph</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            <Link
              to="/#documents"
              className="text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              Services
            </Link>
            <Link
              to="/#receiving"
              className="text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              Fees &amp; Delivery
            </Link>
            <Link
              to="/#before-you-start"
              className="text-sm font-medium text-slate-700 hover:text-blue-700"
            >
              Requirements
            </Link>
            <Link
              to="/faqs"
              className={`text-sm font-medium hover:text-blue-700 ${
                pathname === '/faqs' ? 'text-blue-700' : 'text-slate-700'
              }`}
            >
              Help &amp; FAQs
            </Link>
            <Link
              to="/track"
              className={`text-sm font-medium hover:text-blue-700 ${
                pathname === '/track' ? 'text-blue-700' : 'text-slate-700'
              }`}
            >
              Track Application
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/order"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              Start a Request
            </Link>
          </div>
        </div>
      </header>}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                <ShieldCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <span>PSAHelpline.ph</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Operated by Pilipinas Teleserv, an authorized partner of the Philippine Statistics
                Authority (PSA) for online civil registry document requests.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Quick Links</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <Link to="/order" className="hover:text-blue-700 hover:underline">
                    Start a new request
                  </Link>
                </li>
                <li>
                  <Link to="/track" className="hover:text-blue-700 hover:underline">
                    Track an application
                  </Link>
                </li>
                <li>
                  <Link to="/#receiving" className="hover:text-blue-700 hover:underline">
                    Fees &amp; receiving options
                  </Link>
                </li>
                <li>
                  <Link to="/faqs" className="hover:text-blue-700 hover:underline">
                    Help Center &amp; FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Customer Support</h2>
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-800">
                <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>(02) 8737-1111</span>
              </p>
              <p className="mt-1 text-sm text-slate-600">Monday to Saturday, 8:00 AM – 5:00 PM</p>
              <p className="mt-3 text-xs text-slate-600">
                COMP 013 HCI Redesign Prototype — Client-side simulation only. No real personal data
                or payments are processed.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
