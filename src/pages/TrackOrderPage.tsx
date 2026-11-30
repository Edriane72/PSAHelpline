import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Clock, FileText, Package, Search } from 'lucide-react';
import Layout from '../components/Layout';
import { useOrder } from '../context/OrderContext';
import {
  CERTIFICATE_OPTIONS,
  PAYMENT_OPTIONS,
  RECEIVING_OPTIONS,
  SEED_ORDERS,
  TRACKING_STAGES,
} from '../mockData';
import type { SubmittedOrder } from '../types';

function formatSubmittedDate(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return isoString;
  return parsed.toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function TrackOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { getSubmittedOrders } = useOrder();

  const [query, setQuery] = useState<string>('');
  const [searchedRef, setSearchedRef] = useState<string>('');
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');
  const [matchedOrder, setMatchedOrder] = useState<SubmittedOrder | null>(null);
  const [recentOrders, setRecentOrders] = useState<SubmittedOrder[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const lookupOrder = useCallback(
    (rawRef: string): SubmittedOrder | null => {
      const normalized = rawRef.trim().toUpperCase();
      if (!normalized) return null;

      const localOrders = getSubmittedOrders();
      const fromLocal = localOrders.find(
        (order) => order.referenceNumber.toUpperCase() === normalized,
      );
      if (fromLocal) return fromLocal;

      return (
        SEED_ORDERS.find((order) => order.referenceNumber.toUpperCase() === normalized) ?? null
      );
    },
    [getSubmittedOrders],
  );

  useEffect(() => {
    setRecentOrders(getSubmittedOrders().slice(0, 3));
  }, [getSubmittedOrders]);

  useEffect(() => {
    const refParam = searchParams.get('ref');
    if (!refParam) return;
    const trimmed = refParam.trim();
    if (!trimmed) return;

    setQuery(trimmed);
    setSearchedRef(trimmed);
    setValidationError('');
    setHasSearched(true);
    setMatchedOrder(lookupOrder(trimmed));
  }, [lookupOrder, searchParams]);

  const executeLookup = (rawRef: string) => {
    const trimmed = rawRef.trim();
    if (!trimmed) {
      setValidationError('Please enter a Reference Number (for example, PSA-2026-104821).');
      setSearchedRef('');
      setHasSearched(false);
      setMatchedOrder(null);
      inputRef.current?.focus();
      return;
    }

    setValidationError('');
    setQuery(trimmed);
    setSearchedRef(trimmed);
    setHasSearched(true);
    setMatchedOrder(lookupOrder(trimmed));
    setSearchParams({ ref: trimmed }, { replace: true });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeLookup(query);
  };

  const certOption = matchedOrder
    ? CERTIFICATE_OPTIONS.find((c) => c.id === matchedOrder.certificateType)
    : null;
  const recOption = matchedOrder
    ? RECEIVING_OPTIONS.find((r) => r.id === matchedOrder.receivingMethod)
    : null;
  const payOption = matchedOrder
    ? PAYMENT_OPTIONS.find((p) => p.id === matchedOrder.paymentMethod)
    : null;

  return (
    <Layout>
      <div className="mx-auto max-w-[800px] px-4 py-12 sm:px-6 md:py-16">
        <div className="max-w-2xl">
          <h1 className="font-heading text-[32px] font-bold leading-10 tracking-tight text-text-primary md:text-[40px] md:leading-[48px]">
            Track your PSA application
          </h1>
          <p className="mt-2 text-base leading-relaxed text-text-secondary">
            Enter your Reference Number to check the current processing, release, or delivery stage
            of your request.
          </p>
        </div>

        {/* Search Form Card */}
        <section className="mt-8 rounded-xl border border-border-subtle bg-surface-card p-6">
          <form onSubmit={handleSubmit} noValidate>
            <label
              htmlFor="tracking-ref-input"
              className="block text-sm font-semibold text-text-primary"
            >
              Reference Number
              <span className="ml-1 text-status-error-text" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                ref={inputRef}
                id="tracking-ref-input"
                type="text"
                value={query}
                aria-required="true"
                aria-invalid={Boolean(validationError)}
                aria-describedby={validationError ? 'tracking-ref-error' : undefined}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder="e.g. PSA-2026-104821"
                className="min-h-[48px] flex-1 rounded-lg border border-border-control bg-surface-card px-4 py-2.5 text-base text-text-primary placeholder:text-text-secondary/70 focus:border-action-primary"
              />
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-action-primary px-6 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Check Status</span>
              </button>
            </div>

            {validationError && (
              <p
                id="tracking-ref-error"
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-status-error-text"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{validationError}</span>
              </p>
            )}
          </form>

          {/* Clickable Sample & Recent Reference IDs */}
          <div className="mt-6 border-t border-border-subtle pt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Sample Reference Numbers (Click to test)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SEED_ORDERS.map((sample) => (
                <button
                  key={sample.referenceNumber}
                  type="button"
                  onClick={() => executeLookup(sample.referenceNumber)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-border-control bg-surface-card px-4 py-1.5 font-mono text-xs font-semibold text-text-primary transition-colors hover:border-action-primary hover:bg-surface-tint hover:text-action-primary"
                >
                  {sample.referenceNumber}
                </button>
              ))}
            </div>

            {recentOrders.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-status-success-text">
                  Your Recent Orders (This Browser)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {recentOrders.map((order) => (
                    <button
                      key={order.referenceNumber}
                      type="button"
                      onClick={() => executeLookup(order.referenceNumber)}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-border-brand bg-surface-tint px-4 py-1.5 font-mono text-xs font-semibold text-action-primary transition-colors hover:bg-border-brand/40"
                    >
                      {order.referenceNumber}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Not-Found Error State */}
        {hasSearched && !matchedOrder && (
          <section
            role="alert"
            className="mt-6 rounded-xl border border-red-300 bg-status-error-bg p-6 text-sm text-status-error-text"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h2 className="break-words font-heading text-base font-bold">
                  No order found for &ldquo;{searchedRef}&rdquo;
                </h2>
                <p className="mt-1 leading-relaxed">
                  Please check the spelling of your Reference Number (format:{' '}
                  <span className="font-mono font-semibold">PSA-2026-XXXXXX</span>) or try one of
                  the sample Reference Numbers above.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to="/order"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-action-primary px-4 py-2 text-xs font-semibold text-text-on-dark hover:bg-action-primary-hover"
                  >
                    Start a new request
                  </Link>
                  <Link
                    to="/faqs"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-4 py-2 text-xs font-semibold text-text-primary hover:bg-surface-tint"
                  >
                    Visit Help &amp; FAQs
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Matched Order Summary + 5-Stage Timeline */}
        {matchedOrder && (
          <div className="mt-6 space-y-6">
            <section className="rounded-xl border border-border-subtle bg-surface-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-tint px-3 py-1 text-xs font-semibold text-action-primary">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{TRACKING_STAGES[matchedOrder.stageIndex].label}</span>
                  </span>
                  <h2 className="mt-2 select-all font-mono text-xl font-bold text-text-primary">
                    {matchedOrder.referenceNumber}
                  </h2>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    Submitted on {formatSubmittedDate(matchedOrder.submittedAt)}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-text-secondary">Total Amount</p>
                  <p className="font-heading text-xl font-bold text-action-primary">
                    ₱{matchedOrder.totalAmount}.00
                  </p>
                  <p className="text-xs text-text-secondary">
                    {matchedOrder.copies} {matchedOrder.copies === 1 ? 'copy' : 'copies'} ·{' '}
                    {payOption?.label ?? matchedOrder.paymentMethod}
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <FileText className="h-3.5 w-3.5 text-action-primary" aria-hidden="true" />
                    <span>Certificate &amp; Owner</span>
                  </dt>
                  <dd className="mt-1 font-semibold text-text-primary">
                    {certOption?.name ?? matchedOrder.certificateType}
                  </dd>
                  <dd className="text-xs text-text-secondary">{matchedOrder.ownerDisplayName}</dd>
                </div>

                <div>
                  <dt className="text-xs text-text-secondary">Receiving Option</dt>
                  <dd className="mt-1 font-semibold text-text-primary">
                    {recOption?.label ?? matchedOrder.receivingMethod}
                  </dd>
                  <dd className="text-xs text-text-secondary">{matchedOrder.estimatedDelivery}</dd>
                </div>

                <div className="min-w-0">
                  <dt className="text-xs text-text-secondary">Contact Details</dt>
                  <dd className="mt-1 break-words font-semibold text-text-primary">
                    {matchedOrder.contactEmail}
                  </dd>
                  <dd className="break-words text-xs text-text-secondary">
                    {matchedOrder.contactMobile}
                  </dd>
                </div>
              </dl>
            </section>

            {/* 5-Stage Progress Timeline */}
            <section className="rounded-xl border border-border-subtle bg-surface-card p-6">
              <h2 className="font-heading text-lg font-bold text-text-primary">
                Application Progress
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Current stage:{' '}
                <strong className="text-action-primary">
                  {TRACKING_STAGES[matchedOrder.stageIndex].label}
                </strong>{' '}
                (Stage {matchedOrder.stageIndex + 1} of {TRACKING_STAGES.length})
              </p>

              <ol className="mt-6 space-y-5">
                {TRACKING_STAGES.map((stage) => {
                  const isCompleted = stage.index < matchedOrder.stageIndex;
                  const isCurrent = stage.index === matchedOrder.stageIndex;

                  return (
                    <li
                      key={stage.index}
                      aria-current={isCurrent ? 'step' : undefined}
                      className="flex items-start gap-4"
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isCompleted
                            ? 'bg-status-success-text text-text-on-dark'
                            : isCurrent
                              ? 'bg-action-primary text-text-on-dark ring-4 ring-surface-tint'
                              : 'border border-border-control bg-surface-card text-text-secondary'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        ) : isCurrent ? (
                          <Clock className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          stage.index + 1
                        )}
                      </span>

                      <div className="flex-1 border-b border-border-subtle pb-4 last:border-b-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={`text-sm font-bold ${
                              isCurrent
                                ? 'text-action-primary'
                                : isCompleted
                                  ? 'text-text-primary'
                                  : 'text-text-secondary'
                            }`}
                          >
                            {stage.label}
                          </p>
                          {isCompleted && (
                            <span className="rounded-full bg-status-success-bg px-2.5 py-0.5 text-[11px] font-semibold text-status-success-text">
                              Completed
                            </span>
                          )}
                          {isCurrent && (
                            <span className="rounded-full bg-surface-tint px-2.5 py-0.5 text-[11px] font-semibold text-action-primary">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                          {stage.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>
        )}
      </div>
    </Layout>
  );
}
