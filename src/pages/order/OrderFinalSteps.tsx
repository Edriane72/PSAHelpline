import type { RefObject } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Info,
  Pencil,
  Search,
} from 'lucide-react';
import {
  CERTIFICATE_OPTIONS,
  PAYMENT_OPTIONS,
  RECEIVING_OPTIONS,
  RELATIONSHIP_OPTIONS,
  getUnitPrice,
} from '../../mockData';
import type { OrderDraft, SubmittedOrder } from '../../types';

interface OrderFinalStepsProps {
  step: number;
  draft: OrderDraft;
  submittedOrder: SubmittedOrder | null;
  isProcessingPayment: boolean;
  errors: Record<string, string>;
  stepHeadingRef: RefObject<HTMLHeadingElement>;
  updateOrder: (patch: Partial<OrderDraft>) => void;
  clearError: (field: string) => void;
  onEditStep: (targetStep: number) => void;
}

export default function OrderFinalSteps({
  step,
  draft,
  submittedOrder,
  isProcessingPayment,
  errors,
  stepHeadingRef,
  updateOrder,
  clearError,
  onEditStep,
}: OrderFinalStepsProps) {
  const certOption = CERTIFICATE_OPTIONS.find((c) => c.id === draft.certificateType);
  const relOption = RELATIONSHIP_OPTIONS.find((r) => r.id === draft.relationship);
  const recOption = RECEIVING_OPTIONS.find((r) => r.id === draft.receivingMethod);
  const selectedPayment = PAYMENT_OPTIONS.find((p) => p.id === draft.paymentMethod);

  const unitPrice = getUnitPrice(
    draft.certificateType ?? 'birth',
    draft.receivingMethod ?? 'home_delivery',
  );
  const totalAmount = unitPrice * draft.details.copies;

  const ownerFullName = [
    draft.details.ownerName.firstName,
    draft.details.ownerName.noMiddleName ? '' : draft.details.ownerName.middleName,
    draft.details.ownerName.lastName,
  ]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ');

  const eventDateLabel =
    draft.certificateType === 'marriage'
      ? 'Date of marriage'
      : draft.certificateType === 'death'
        ? 'Date of death'
        : 'Date of birth';

  const eventPlaceLabel =
    draft.certificateType === 'marriage'
      ? 'Place of marriage'
      : draft.certificateType === 'death'
        ? 'Place of death'
        : 'Place of birth';

  // Step 7: Review Your Request
  if (step === 7) {
    const method = draft.receivingMethod ?? 'home_delivery';
    const formattedAddress = [
      draft.delivery.houseStreet,
      draft.delivery.barangay,
      draft.delivery.cityMunicipality,
      draft.delivery.province,
      draft.delivery.postalCode,
    ]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(', ');

    return (
      <div>
        <h1
          ref={stepHeadingRef}
          tabIndex={-1}
          className="text-2xl font-bold tracking-tight text-slate-900 focus:outline-none"
        >
          Review your request
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Double-check your details before proceeding to payment. Use <strong>Edit</strong> on any
          section to update information without losing your other entries.
        </p>

        <div className="mt-6 space-y-4">
          {/* Document & Receiving Summary */}
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Document &amp; Receiving
              </h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEditStep(0)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditStep(2)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Receiving</span>
                </button>
              </div>
            </div>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-500">Certificate</dt>
                <dd className="font-semibold text-slate-900">{certOption?.name ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Requested For</dt>
                <dd className="font-semibold text-slate-900">{relOption?.label ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Receiving Option</dt>
                <dd className="font-semibold text-slate-900">{recOption?.label ?? '—'}</dd>
              </div>
            </dl>
          </section>

          {/* Certificate Details Summary */}
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Certificate Details
              </h2>
              <button
                type="button"
                onClick={() => onEditStep(3)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </div>
            <dl className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Certificate Owner</dt>
                <dd className="font-semibold text-slate-900">{ownerFullName || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Sex Recorded at Birth</dt>
                <dd className="font-semibold capitalize text-slate-900">
                  {draft.details.sexAtBirth || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{eventDateLabel}</dt>
                <dd className="font-semibold text-slate-900">{draft.details.dateOfEvent || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{eventPlaceLabel}</dt>
                <dd className="font-semibold text-slate-900">
                  {draft.details.placeOfEvent || '—'}
                </dd>
              </div>
              {draft.certificateType === 'birth' && (
                <>
                  <div>
                    <dt className="text-xs text-slate-500">Mother&apos;s Maiden Name</dt>
                    <dd className="font-semibold text-slate-900">
                      {draft.details.motherMaidenName || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Father&apos;s Full Name</dt>
                    <dd className="font-semibold text-slate-900">
                      {draft.details.fatherName?.trim() || 'Not specified'}
                    </dd>
                  </div>
                </>
              )}
              {draft.certificateType === 'marriage' && (
                <div>
                  <dt className="text-xs text-slate-500">Spouse&apos;s Full Name</dt>
                  <dd className="font-semibold text-slate-900">
                    {draft.details.spouseName || '—'}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-slate-500">Purpose</dt>
                <dd className="font-semibold text-slate-900">{draft.details.purpose || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Copies</dt>
                <dd className="font-semibold text-slate-900">
                  {draft.details.copies} {draft.details.copies === 1 ? 'copy' : 'copies'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Contact & Delivery Summary */}
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Contact &amp; Delivery
              </h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEditStep(4)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Contact</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditStep(5)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Delivery</span>
                </button>
              </div>
            </div>
            <dl className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Requester Name</dt>
                <dd className="font-semibold text-slate-900">{draft.contact.fullName || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Mobile &amp; Email</dt>
                <dd className="font-semibold text-slate-900">
                  {draft.contact.mobileNumber} · {draft.contact.email}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">
                  {method === 'branch_pickup'
                    ? 'Pickup Branch'
                    : method === 'e_certificate'
                      ? 'E-Certificate Recipient'
                      : method === 'international'
                        ? 'Destination Country'
                        : 'Delivery Address'}
                </dt>
                <dd className="font-semibold text-slate-900">
                  {method === 'branch_pickup'
                    ? draft.delivery.pickupBranch || '—'
                    : method === 'e_certificate'
                      ? draft.contact.email || '—'
                      : method === 'international'
                        ? `${draft.delivery.destinationCountry || '—'} (Self-arranged courier acknowledged)`
                        : formattedAddress || '—'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Fee Breakdown */}
          <section className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wide text-blue-800">
              Fee Breakdown
            </h2>
            <div className="mt-2.5 flex items-center justify-between text-sm text-slate-700">
              <span>
                {certOption?.name ?? 'PSA Certificate'} ({recOption?.label ?? 'Delivery'}) ×{' '}
                {draft.details.copies}
              </span>
              <span className="font-semibold text-slate-900">
                ₱{unitPrice}.00 × {draft.details.copies}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-blue-200 pt-2.5 text-base font-bold text-slate-900">
              <span>Total Amount Due</span>
              <span className="text-blue-800">₱{totalAmount}.00</span>
            </div>
          </section>

          {/* Required Agreements */}
          <div className="space-y-3 pt-2">
            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draft.agreements.accuracyConfirmed}
                  aria-required="true"
                  onChange={(e) => {
                    updateOrder({
                      agreements: { ...draft.agreements, accuracyConfirmed: e.target.checked },
                    });
                    clearError('accuracyConfirmed');
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                />
                <span>
                  I confirm that all information provided above is accurate.
                  <span className="ml-1 text-red-600" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </span>
              </label>
              {errors.accuracyConfirmed && (
                <p
                  role="alert"
                  className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.accuracyConfirmed}</span>
                </p>
              )}
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800">
                <input
                  type="checkbox"
                  checked={draft.agreements.termsAccepted}
                  aria-required="true"
                  onChange={(e) => {
                    updateOrder({
                      agreements: { ...draft.agreements, termsAccepted: e.target.checked },
                    });
                    clearError('termsAccepted');
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                />
                <span>
                  I accept the User Agreement and acknowledge the Privacy Policy.
                  <span className="ml-1 text-red-600" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </span>
              </label>
              {errors.termsAccepted && (
                <p
                  role="alert"
                  className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-600"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.termsAccepted}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 8: Payment (Simulated)
  if (step === 8) {
    return (
      <div>
        <h1
          ref={stepHeadingRef}
          tabIndex={-1}
          className="text-2xl font-bold tracking-tight text-slate-900 focus:outline-none"
        >
          Payment
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Choose your preferred payment method below. Instructions update automatically based on
          your selection.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-5 w-5 text-blue-700" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-slate-600">Amount due</p>
              <p className="text-sm font-semibold text-slate-900">
                {certOption?.name ?? 'PSA Certificate'} · {draft.details.copies}{' '}
                {draft.details.copies === 1 ? 'copy' : 'copies'}
              </p>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-800">₱{totalAmount}.00</p>
        </div>

        <fieldset disabled={isProcessingPayment} className="mt-6 disabled:opacity-60">
          <legend className="mb-3 text-sm font-semibold text-slate-800">
            Choose a payment method
            <span className="ml-1 text-red-600" aria-hidden="true">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </legend>
          <div className="space-y-2.5">
            {PAYMENT_OPTIONS.map((option) => {
              const isSelected = draft.paymentMethod === option.id;
              return (
                <label
                  key={option.id}
                  className={`flex items-start gap-3 rounded-xl border p-4 transition ${
                    isProcessingPayment ? 'cursor-not-allowed' : 'cursor-pointer'
                  } ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50/60 ring-1 ring-blue-700'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={isSelected}
                    aria-required="true"
                    onChange={() => {
                      updateOrder({ paymentMethod: option.id });
                      clearError('paymentMethod');
                    }}
                    className="mt-0.5 h-4 w-4 border-slate-300 text-blue-700 focus:ring-blue-700"
                  />
                  <div>
                    <span className="block text-sm font-bold text-slate-900">{option.label}</span>
                    <span className="mt-0.5 block text-xs text-slate-600">{option.subtitle}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        {selectedPayment && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Info className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>How to pay with {selectedPayment.label}</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
              {selectedPayment.instructions.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Demo Prototype Notice: No real payment or charge will be processed.
            </p>
          </div>
        )}

        {errors.paymentMethod && (
          <p
            role="alert"
            className="mt-4 flex items-center gap-1.5 text-sm font-medium text-red-600"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errors.paymentMethod}</span>
          </p>
        )}
      </div>
    );
  }

  // Step 9: Confirmation (Request Received)
  const confirmedCert = CERTIFICATE_OPTIONS.find((c) => c.id === submittedOrder?.certificateType);
  const confirmedPayment = PAYMENT_OPTIONS.find((p) => p.id === submittedOrder?.paymentMethod);

  return (
    <div className="py-2 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1
        ref={stepHeadingRef}
        tabIndex={-1}
        className="mt-4 text-2xl font-bold tracking-tight text-slate-900 focus:outline-none"
      >
        Request received
      </h1>
      <p className="mt-1.5 text-sm text-slate-600">
        Your request for a{' '}
        <span className="font-semibold text-slate-900">
          {confirmedCert?.name ?? 'PSA certificate'}
        </span>{' '}
        has been submitted.
      </p>

      {submittedOrder && (
        <>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left">
            <div className="border-b border-slate-200 pb-3 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Reference / Transaction ID
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-blue-800">
                {submittedOrder.referenceNumber}
              </p>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Estimated Delivery / Release</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {submittedOrder.estimatedDelivery}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Payment Method</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {confirmedPayment?.label ?? submittedOrder.paymentMethod}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {submittedOrder.contactEmail}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Mobile No.</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {submittedOrder.contactMobile}
                </dd>
              </div>
              <div className="sm:col-span-2 flex items-center justify-between border-t border-slate-200 pt-3">
                <dt className="text-sm font-semibold text-slate-700">Amount Paid</dt>
                <dd className="text-lg font-bold text-emerald-700">
                  ₱{submittedOrder.totalAmount}.00
                </dd>
              </div>
            </dl>

            {submittedOrder.paymentMethod === 'otc_cash' && (
              <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                <strong>Over-the-Counter Reminder:</strong> Present Reference ID{' '}
                <span className="font-mono font-bold">{submittedOrder.referenceNumber}</span> at any
                7-Eleven (CLiQQ) or Palawan Pawnshop branch within 48 hours to complete cash
                payment.
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/track?ref=${encodeURIComponent(submittedOrder.referenceNumber)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Track this request</span>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Return to Home
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
