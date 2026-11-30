import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, Phone, Search, X } from 'lucide-react';
import Layout from '../components/Layout';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../mockData';
import type { FaqCategory } from '../types';

type SelectedCategory = 'All' | FaqCategory;

export default function HelpFaqsPage() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<SelectedCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [searchQuery, selectedCategory]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    searchInputRef.current?.focus();
  };

  const categories: SelectedCategory[] = ['All', ...FAQ_CATEGORIES];

  return (
    <Layout>
      <div className="mx-auto max-w-[800px] px-4 py-12 sm:px-6 md:py-16">
        <div className="max-w-2xl">
          <h1 className="font-heading text-[32px] font-bold leading-10 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
            Help Center &amp; FAQs
          </h1>
          <p className="mt-2 text-base leading-relaxed text-text-secondary">
            Search common questions about PSA certificate fees, cash and e-wallet payments,
            delivery timelines, international courier rules, and processing delays.
          </p>
        </div>

        {/* Search & Category Filters */}
        <section className="mt-8 rounded-xl border border-border-subtle bg-surface-card p-6">
          <div>
            <label
              htmlFor="faq-search-input"
              className="block text-sm font-semibold text-text-primary"
            >
              Search questions
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="faq-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try searching 'GCash', '7-Eleven', 'international', or 'delay'..."
                className="min-h-[48px] w-full rounded-lg border border-border-control bg-surface-card py-2.5 pl-10 pr-12 text-base text-text-primary placeholder:text-text-secondary/70 focus:border-action-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="absolute right-1 top-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-tint hover:text-text-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Filter by topic
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex min-h-[44px] items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-action-primary text-text-on-dark'
                        : 'border border-border-control bg-surface-card text-text-primary hover:border-action-primary hover:bg-surface-tint hover:text-action-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-xs text-text-secondary" aria-live="polite">
            Showing <strong className="text-text-primary">{filteredFaqs.length}</strong> of{' '}
            {FAQ_ITEMS.length} questions
          </p>
        </section>

        {/* Results Accordion or Empty State */}
        {filteredFaqs.length === 0 ? (
          <section className="mt-6 rounded-xl border border-border-subtle bg-surface-card p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-tint text-action-primary">
              <HelpCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-heading text-lg font-bold text-text-primary">
              No matching questions found
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              We couldn&apos;t find an FAQ matching your current search or topic filter. Try
              clearing your filters or calling our support hotline.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-5 py-2 text-sm font-semibold text-text-on-dark hover:bg-action-primary-hover"
              >
                Clear filters
              </button>
              <a
                href="tel:+63287371111"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border-control bg-surface-card px-5 py-2 text-sm font-semibold text-text-primary hover:bg-surface-tint"
              >
                <Phone className="h-4 w-4 text-action-primary" aria-hidden="true" />
                <span>Call (02) 8737-1111</span>
              </a>
            </div>
          </section>
        ) : (
          <section
            aria-label="Frequently asked questions"
            className="mt-6 divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface-card"
          >
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const triggerId = `faq-trigger-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;

              return (
                <div key={faq.id}>
                  <h2 className="m-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface-tint"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-surface-tint px-2.5 py-0.5 text-[11px] font-semibold text-action-primary">
                          {faq.category}
                        </span>
                        <span className="mt-1.5 block text-base font-semibold text-text-primary">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-text-secondary transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h2>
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
          </section>
        )}

        {/* Bottom Support Bar */}
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-subtle bg-surface-subtle p-6">
          <div>
            <h2 className="font-heading text-base font-bold text-text-primary">
              Still need assistance?
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Call PSAHelpline Support at{' '}
              <a
                href="tel:+63287371111"
                className="font-semibold text-action-primary underline underline-offset-4 hover:text-action-primary-hover"
              >
                (02) 8737-1111
              </a>{' '}
              (Monday to Saturday, 8:00 AM – 5:00 PM).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/track"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2 text-sm font-semibold text-text-primary hover:bg-surface-tint"
            >
              Track an application
            </Link>
            <Link
              to="/order"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-5 py-2 text-sm font-semibold text-text-on-dark hover:bg-action-primary-hover"
            >
              Start a new request
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
