import { useMemo, useState } from 'react';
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
  };

  const categories: SelectedCategory[] = ['All', ...FAQ_CATEGORIES];

  return (
    <Layout>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Help Center &amp; FAQs
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Search common questions about PSA certificate fees, cash and e-wallet payments,
            delivery timelines, international courier rules, and processing delays.
          </p>
        </div>

        {/* Search & Category Filters */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="faq-search-input" className="block text-sm font-semibold text-slate-800">
              Search questions
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="faq-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try searching 'GCash', '7-Eleven', 'international', or 'delay'..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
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
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-blue-700 text-white shadow-sm'
                        : 'border border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500" aria-live="polite">
            Showing <strong className="text-slate-700">{filteredFaqs.length}</strong> of{' '}
            {FAQ_ITEMS.length} questions
          </p>
        </section>

        {/* Results Accordion or Empty State */}
        {filteredFaqs.length === 0 ? (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <HelpCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">No matching questions found</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              We couldn&apos;t find an FAQ matching your current search or topic filter. Try
              clearing your filters or calling our support hotline.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleClearFilters}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Clear filters
              </button>
              <a
                href="tel:+63287371111"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Call (02) 8737-1111</span>
              </a>
            </div>
          </section>
        ) : (
          <section
            aria-label="Frequently asked questions"
            className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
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
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-50"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {faq.category}
                        </span>
                        <span className="mt-1.5 block text-sm font-bold text-slate-900">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h2>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-6 pb-5 text-sm leading-relaxed text-slate-600"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* Bottom Support Bar */}
        <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-900">Still need assistance?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Call PSAHelpline Support at{' '}
              <a
                href="tel:+63287371111"
                className="font-semibold text-blue-700 hover:underline"
              >
                (02) 8737-1111
              </a>{' '}
              (Monday to Saturday, 8:00 AM – 5:00 PM).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/track"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Track an application
            </Link>
            <Link
              to="/order"
              className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Start a new request
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
