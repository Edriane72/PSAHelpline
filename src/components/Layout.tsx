import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, X } from 'lucide-react';
import psaHelplineLogo from '../assets/branding/psahelpline-logo.svg';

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
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHero = headerVariant === 'hero';

  return (
    <div className="flex min-h-screen flex-col bg-surface-page text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-action-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-text-on-dark"
      >
        Skip to main content
      </a>

      <header
        className={
          isHero
            ? 'relative z-30 border-b border-white/25 bg-hero-text-backing text-text-on-dark'
            : 'sticky top-0 z-30 border-b border-border-subtle bg-surface-page/95 text-text-primary backdrop-blur'
        }
      >
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            to="/"
            className={`flex min-h-[44px] items-center gap-2.5 text-lg font-bold tracking-tight ${
              isHero
                ? 'focus-on-dark text-text-on-dark hover:opacity-90'
                : 'text-text-primary hover:text-action-primary'
            }`}
          >
            <img
              src={psaHelplineLogo}
              alt=""
              className="h-9 w-9 shrink-0 rounded-full bg-white p-0.5"
            />
            <span className="font-heading text-xl font-bold">
              PSAHelpline<span className={isHero ? 'text-text-on-dark' : 'text-brand-green'}>.ph</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex min-h-[44px] items-center text-base font-medium transition-colors ${
                    isHero
                      ? 'focus-on-dark text-text-on-dark hover:underline'
                      : isActive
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
              className={`hidden min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${
                isHero
                  ? 'focus-on-dark bg-brand-blue text-text-on-dark hover:bg-brand-blue-hover'
                  : 'bg-action-primary text-text-on-dark hover:bg-action-primary-hover active:bg-action-primary-pressed'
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
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border lg:hidden ${
                isHero
                  ? 'focus-on-dark border-white/40 text-text-on-dark hover:bg-white/10'
                  : 'border-border-control text-text-primary hover:bg-surface-tint'
              }`}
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
            className={`border-t px-4 py-4 sm:px-6 lg:hidden ${
              isHero
                ? 'border-white/20 bg-hero-text-backing text-text-on-dark'
                : 'border-border-subtle bg-surface-page text-text-primary'
            }`}
          >
            <div className="mx-auto flex max-w-site flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium ${
                    isHero
                      ? 'focus-on-dark text-text-on-dark hover:bg-white/10'
                      : 'text-text-primary hover:bg-surface-tint hover:text-action-primary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/order"
                onClick={() => setMobileMenuOpen(false)}
                className={`mt-2 flex min-h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold ${
                  isHero
                    ? 'focus-on-dark bg-brand-blue text-text-on-dark hover:bg-brand-blue-hover'
                    : 'bg-action-primary text-text-on-dark hover:bg-action-primary-hover'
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

      <footer className="border-t border-border-subtle bg-surface-page">
        <div className="mx-auto max-w-site px-4 py-10 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 text-base font-bold text-text-primary">
                <ShieldCheck className="h-5 w-5 text-action-primary" aria-hidden="true" />
                <span className="font-heading">PSAHelpline.ph</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Operated by Pilipinas Teleserv, an authorized partner of the Philippine Statistics
                Authority (PSA) for online civil registry document requests.
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-text-primary">Quick Links</h2>
              <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                <li>
                  <Link to="/order" className="hover:text-action-primary hover:underline">
                    Start a new request
                  </Link>
                </li>
                <li>
                  <Link to="/track" className="hover:text-action-primary hover:underline">
                    Track an application
                  </Link>
                </li>
                <li>
                  <Link to="/#receiving" className="hover:text-action-primary hover:underline">
                    Fees &amp; receiving options
                  </Link>
                </li>
                <li>
                  <Link to="/faqs" className="hover:text-action-primary hover:underline">
                    Help Center &amp; FAQs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-bold text-text-primary">Customer Support</h2>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-text-primary">
                <Phone className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>(02) 8737-1111</span>
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Monday to Saturday, 8:00 AM – 5:00 PM
              </p>
              <p className="mt-3 text-xs text-text-secondary">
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
