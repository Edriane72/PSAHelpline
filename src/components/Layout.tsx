import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import psaHelplineLogo from '../assets/branding/psahelpline-logo.svg';
import psaLogoImg from '../assets/branding/psa-logo.png';

interface LayoutProps {
  children: ReactNode;
  headerVariant?: 'hero' | 'utility';
}

const NAV_ITEMS = [
  { label: 'Services', to: '/#documents' },
  { label: 'Delivery', to: '/#receiving' },
  { label: 'Requirements', to: '/#before-you-start' },
  { label: 'FAQ', to: '/faqs' },
  { label: 'Track Application', to: '/track' },
] as const;

export default function Layout({ children, headerVariant = 'utility' }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, hash]);

  const isHero = headerVariant === 'hero';

  return (
    <div className="flex min-h-screen flex-col bg-surface-page text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-action-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-text-on-dark"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-border-subtle bg-surface-page text-text-primary">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex min-h-[44px] items-center gap-3 rounded-lg hover:opacity-85"
          >
            <img
              src={psaLogoImg}
              alt=""
              className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
            />
            <img
              src={psaHelplineLogo}
              alt="PSAHelpline.ph"
              className="h-6 w-auto shrink-0 sm:h-7"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex min-h-[44px] items-center text-base font-medium transition-colors ${
                    isActive
                      ? 'font-semibold text-action-primary underline underline-offset-4'
                      : 'text-text-primary hover:text-action-primary hover:underline'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/order"
              className={`hidden min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-text-on-dark transition-colors sm:inline-flex ${
                isHero
                  ? 'bg-brand-blue hover:bg-brand-blue-hover'
                  : 'bg-action-primary hover:bg-action-primary-hover active:bg-action-primary-pressed'
              }`}
            >
              Start a Request
            </Link>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-control text-text-primary hover:bg-surface-tint lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Compact Menu (< lg) */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-border-subtle bg-surface-page px-4 py-4 text-text-primary sm:px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-site flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-text-primary hover:bg-surface-tint hover:text-action-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/order"
                onClick={() => setMobileMenuOpen(false)}
                className={`mt-2 flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-text-on-dark ${
                  isHero
                    ? 'bg-brand-blue hover:bg-brand-blue-hover'
                    : 'bg-action-primary hover:bg-action-primary-hover'
                }`}
              >
                Start a Request
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border-subtle bg-surface-subtle">
        <div className="mx-auto max-w-site px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <img
                src={psaHelplineLogo}
                alt="PSAHelpline.ph"
                className="h-5 w-auto"
              />
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Operated by{' '}
                <a
                  href="https://teleserv.ph/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-action-primary underline-offset-4 hover:text-action-primary-hover hover:underline"
                >
                  Pilipinas Teleserv
                </a>
                , an authorized partner of the Philippine Statistics Authority (PSA) for online
                civil registry document requests.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-text-primary">
                Quick Links
              </h2>
              <ul className="mt-2 text-sm text-text-secondary lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3 lg:gap-x-4">
                <li>
                  <Link
                    to="/order"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    Start a new request
                  </Link>
                </li>
                <li>
                  <Link
                    to="/track"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    Track an application
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#receiving"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    Fees &amp; receiving options
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faqs"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    Help Center &amp; FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/user-agreement"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    User Agreement
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-action-primary hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-text-primary">
                Customer Support
              </h2>
              <p className="mt-2 text-sm font-semibold text-text-primary">
                <a
                  href="tel:+63287371111"
                  className="inline-flex min-h-[44px] items-center gap-2 hover:text-action-primary hover:underline"
                >
                  <Phone className="h-4 w-4 text-action-primary" aria-hidden="true" />
                  <span>(02) 8737-1111</span>
                </a>
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Monday to Saturday, 8:00 AM – 5:00 PM
              </p>
              <p className="mt-4 text-xs leading-relaxed text-text-secondary">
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
