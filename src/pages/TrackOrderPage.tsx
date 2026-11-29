import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Package,
  Search,
} from 'lucide-react';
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
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Track your PSA application
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter your Reference Number to check the current processing, release, or delivery stage
            of your request.
          </p>
        </div>

        {/* Search Form Card */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="tracking-ref-input" className="block text-sm font-semibold text-slate-800">
              Reference Number
              <span className="ml-1 text-red-600" aria-hidden="true">
                *
              </span>
              <span className="sr-only"> (required)</span>
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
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
                className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Check Status</span>
              </button>
            </div>

            {validationError && (
              <p
                id="tracking-ref-error"
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{validationError}</span>
              </p>
            )}
          </form>

          {/* Clickable Sample & Recent Reference IDs */}
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Sample Reference Numbers (Click to test)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SEED_ORDERS.map((sample) => (
                <button
                  key={sample.referenceNumber}
                  type="button"
                  onClick={() => executeLookup(sample.referenceNumber)}
                  className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800"
                >
                  {sample.referenceNumber}
                </button>
              ))}
            </div>

            {recentOrders.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Your Recent Orders (This Browser)
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentOrders.map((order) => (
                    <button
                      key={order.referenceNumber}
                      type="button"
                      onClick={() => executeLookup(order.referenceNumber)}
                      className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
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
            className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-900"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-red-900">
                  No order found for &ldquo;{searchedRef}&rdquo;
                </h2>
                <p className="mt-1 text-red-800">
                  Please check the spelling of your Reference Number (format:{' '}
                  <span className="font-mono font-semibold">PSA-2026-XXXXXX</span>) or try one of
                  the sample Reference Numbers above.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to="/order"
                    className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    Start a new request
                  </Link>
                  <Link
                    to="/faqs"
                    className="rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-50"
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
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{TRACKING_STAGES[matchedOrder.stageIndex].label}</span>
                  </span>
                  <h2 className="mt-2 font-mono text-xl font-bold text-slate-900">
                    {matchedOrder.referenceNumber}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Submitted on {formatSubmittedDate(matchedOrder.submittedAt)}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-500">Total Amount</p>
                  <p className="text-lg font-bold text-slate-900">
                    ₱{matchedOrder.totalAmount}.00
                  </p>
                  <p className="text-xs text-slate-600">
                    {matchedOrder.copies} {matchedOrder.copies === 1 ? 'copy' : 'copies'} ·{' '}
                    {payOption?.label ?? matchedOrder.paymentMethod}
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-slate-500">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Certificate &amp; Owner</span>
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    {certOption?.name ?? matchedOrder.certificateType}
                  </dd>
                  <dd className="text-xs text-slate-600">{matchedOrder.ownerDisplayName}</dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-500">Receiving Option</dt>
                  <dd className="mt-1 font-semibold text-slate-900">
                    {recOption?.label ?? matchedOrder.receivingMethod}
                  </dd>
                  <dd className="text-xs text-slate-600">{matchedOrder.estimatedDelivery}</dd>
                </div>

                <div>
                  <dt className="text-xs text-slate-500">Contact Details</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{matchedOrder.contactEmail}</dd>
                  <dd className="text-xs text-slate-600">{matchedOrder.contactMobile}</dd>
                </div>
              </dl>
            </section>

            {/* 5-Stage Progress Timeline */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">Application Progress</h2>
              <p className="mt-1 text-xs text-slate-600">
                Current stage:{' '}
                <strong className="text-blue-800">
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
                            ? 'bg-emerald-700 text-white'
                            : isCurrent
                              ? 'bg-blue-700 text-white ring-4 ring-blue-100'
                              : 'border border-slate-300 bg-slate-50 text-slate-500'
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

                      <div className="flex-1 border-b border-slate-100 pb-4 last:border-b-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p
                            className={`text-sm font-bold ${
                              isCurrent
                                ? 'text-blue-800'
                                : isCompleted
                                  ? 'text-slate-900'
                                  : 'text-slate-500'
                            }`}
                          >
                            {stage.label}
                          </p>
                          {isCompleted && (
                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                              Completed
                            </span>
                          )}
                          {isCurrent && (
                            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
