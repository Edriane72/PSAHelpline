import type { RefObject } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, CreditCard, Info, Pencil, Search } from 'lucide-react';
import {
  CERTIFICATE_OPTIONS,
  PAYMENT_OPTIONS,
  RECEIVING_OPTIONS,
  RELATIONSHIP_OPTIONS,
  getUnitPrice,
} from '../../mockData';
import type { OrderDraft, PaymentMethod, SubmittedOrder } from '../../types';
import qrphLogo from '../../assets/payments/qrph.png';
import cardLogo from '../../assets/payments/card.png';
import gcashLogo from '../../assets/payments/gcash.png';
import mayaLogo from '../../assets/payments/maya.png';
import sevenElevenLogo from '../../assets/payments/7-eleven.png';
import bancnetLogo from '../../assets/payments/bancnet.png';
import dragonpayLogo from '../../assets/payments/dragonpay.png';

const PAYMENT_LOGOS: Record<PaymentMethod, Array<{ src: string; alt: string }>> = {
  card: [{ src: cardLogo, alt: 'Visa and Mastercard' }],
  gcash: [{ src: gcashLogo, alt: 'GCash' }],
  maya: [{ src: mayaLogo, alt: 'Maya' }],
  qr_ph: [{ src: qrphLogo, alt: 'QR Ph' }],
  online_banking: [
    { src: bancnetLogo, alt: 'BancNet' },
    { src: dragonpayLogo, alt: 'Dragonpay' },
  ],
  otc_cash: [
    { src: sevenElevenLogo, alt: '7-Eleven' },
    { src: dragonpayLogo, alt: 'Dragonpay' },
  ],
};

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
          className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
        >
          Review your request
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">
          Double-check your details before proceeding to payment. Use <strong>Edit</strong> on any
          section to update information without losing your other entries.
        </p>

        <div className="mt-6 space-y-4">
          {/* Document & Receiving Summary */}
          <section className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-text-secondary">
                Document &amp; Receiving
              </h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEditStep(0)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded px-1.5 text-xs font-semibold text-action-primary underline-offset-4 hover:bg-surface-tint hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditStep(2)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded px-1.5 text-xs font-semibold text-action-primary underline-offset-4 hover:bg-surface-tint hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Receiving</span>
                </button>
              </div>
            </div>
            <dl className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-text-secondary">Certificate</dt>
                <dd className="font-semibold text-text-primary">{certOption?.name ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Purpose of Request</dt>
                <dd className="font-semibold text-text-primary">{draft.details.purpose || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Number of Copies</dt>
                <dd className="font-semibold text-text-primary">
                  {draft.details.copies} {draft.details.copies === 1 ? 'copy' : 'copies'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Requested For</dt>
                <dd className="font-semibold text-text-primary">{relOption?.label ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Receiving Option</dt>
                <dd className="font-semibold text-text-primary">{recOption?.label ?? '—'}</dd>
              </div>
            </dl>
          </section>

          {/* Certificate Details Summary */}
          <section className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-text-secondary">
                Certificate Details
              </h2>
              <button
                type="button"
                onClick={() => onEditStep(3)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded px-1.5 text-xs font-semibold text-action-primary underline-offset-4 hover:bg-surface-tint hover:underline"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </div>
            <dl className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-text-secondary">Certificate Owner</dt>
                <dd className="font-semibold text-text-primary">{ownerFullName || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Sex Recorded at Birth</dt>
                <dd className="font-semibold capitalize text-text-primary">
                  {draft.details.sexAtBirth || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">{eventDateLabel}</dt>
                <dd className="font-semibold text-text-primary">
                  {draft.details.dateOfEvent || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">{eventPlaceLabel}</dt>
                <dd className="font-semibold text-text-primary">
                  {draft.details.placeOfEvent || '—'}
                </dd>
              </div>
              {draft.certificateType === 'birth' && (
                <>
                  <div>
                    <dt className="text-xs text-text-secondary">Mother&apos;s Maiden Name</dt>
                    <dd className="font-semibold text-text-primary">
                      {draft.details.motherMaidenName || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text-secondary">Father&apos;s Full Name</dt>
                    <dd className="font-semibold text-text-primary">
                      {draft.details.fatherName?.trim() || 'Not specified'}
                    </dd>
                  </div>
                </>
              )}
              {draft.certificateType === 'marriage' && (
                <div>
                  <dt className="text-xs text-text-secondary">Spouse&apos;s Full Name</dt>
                  <dd className="font-semibold text-text-primary">
                    {draft.details.spouseName || '—'}
                  </dd>
                </div>
              )}
            </dl>
          </section>

          {/* Contact & Delivery Summary */}
          <section className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wide text-text-secondary">
                Contact &amp; Delivery
              </h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEditStep(4)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded px-1.5 text-xs font-semibold text-action-primary underline-offset-4 hover:bg-surface-tint hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Contact</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditStep(5)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded px-1.5 text-xs font-semibold text-action-primary underline-offset-4 hover:bg-surface-tint hover:underline"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" />
                  <span>Edit Delivery</span>
                </button>
              </div>
            </div>
            <dl className="mt-3 grid gap-2.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-text-secondary">Requester Name</dt>
                <dd className="font-semibold text-text-primary">{draft.contact.fullName || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Mobile &amp; Email</dt>
                <dd className="font-semibold text-text-primary">
                  {draft.contact.mobileNumber} · {draft.contact.email}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-text-secondary">
                  {method === 'branch_pickup'
                    ? 'Pickup Branch'
                    : method === 'e_certificate'
                      ? 'E-Certificate Recipient'
                      : method === 'international'
                        ? 'Destination Country'
                        : 'Delivery Address'}
                </dt>
                <dd className="font-semibold text-text-primary">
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
          <section className="rounded-xl border-2 border-border-brand bg-surface-tint p-4">
            <h2 className="text-xs font-bold uppercase tracking-wide text-action-primary">
              Fee Breakdown
            </h2>
            <div className="mt-2.5 flex items-center justify-between text-sm text-text-secondary">
              <span>
                {certOption?.name ?? 'PSA Certificate'} ({recOption?.label ?? 'Delivery'}) ×{' '}
                {draft.details.copies}
              </span>
              <span className="font-semibold text-text-primary">
                ₱{unitPrice}.00 × {draft.details.copies}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-border-brand pt-2.5 text-base font-bold text-text-primary">
              <span>Total Amount Due</span>
              <span className="font-heading text-xl text-action-primary">₱{totalAmount}.00</span>
            </div>
          </section>

          {/* Required Agreements */}
          <div className="space-y-3 pt-2">
            <div>
              <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={draft.agreements.accuracyConfirmed}
                  aria-required="true"
                  aria-invalid={Boolean(errors.accuracyConfirmed)}
                  aria-describedby={
                    errors.accuracyConfirmed ? 'accuracy-confirmed-error' : undefined
                  }
                  onChange={(e) => {
                    updateOrder({
                      agreements: { ...draft.agreements, accuracyConfirmed: e.target.checked },
                    });
                    clearError('accuracyConfirmed');
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-border-control accent-action-primary"
                />
                <span>
                  I confirm that all information provided above is accurate.
                  <span className="ml-1 text-status-error-text" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </span>
              </label>
              {errors.accuracyConfirmed && (
                <p
                  id="accuracy-confirmed-error"
                  role="alert"
                  className="mt-1 flex items-center gap-1.5 text-xs font-medium text-status-error-text"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.accuracyConfirmed}</span>
                </p>
              )}
            </div>

            <div>
              <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 text-sm text-text-primary">
                <input
                  type="checkbox"
                  checked={draft.agreements.termsAccepted}
                  aria-required="true"
                  aria-invalid={Boolean(errors.termsAccepted)}
                  aria-describedby={errors.termsAccepted ? 'terms-accepted-error' : undefined}
                  onChange={(e) => {
                    updateOrder({
                      agreements: { ...draft.agreements, termsAccepted: e.target.checked },
                    });
                    clearError('termsAccepted');
                  }}
                  className="mt-0.5 h-4 w-4 rounded border-border-control accent-action-primary"
                />
                <span>
                  I accept the User Agreement and acknowledge the Privacy Policy.
                  <span className="ml-1 text-status-error-text" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </span>
              </label>
              {errors.termsAccepted && (
                <p
                  id="terms-accepted-error"
                  role="alert"
                  className="mt-1 flex items-center gap-1.5 text-xs font-medium text-status-error-text"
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
          className="font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px] sm:leading-9"
        >
          Payment
        </h1>
        <p className="mt-1.5 text-sm text-text-secondary">
          Choose your preferred payment method below. Instructions update automatically based on
          your selection.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-border-brand bg-surface-tint px-5 py-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-5 w-5 text-action-primary" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium text-text-secondary">Amount due</p>
              <p className="text-sm font-semibold text-text-primary">
                {certOption?.name ?? 'PSA Certificate'} · {draft.details.copies}{' '}
                {draft.details.copies === 1 ? 'copy' : 'copies'}
              </p>
            </div>
          </div>
          <p className="font-heading text-2xl font-bold text-action-primary">₱{totalAmount}.00</p>
        </div>

        <fieldset disabled={isProcessingPayment} className="mt-6">
          <legend className="mb-3 text-sm font-semibold text-text-primary">
            Choose a payment method
            <span className="ml-1 text-status-error-text" aria-hidden="true">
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
                  className={`flex min-h-[56px] items-start gap-3 rounded-xl border p-4 transition-colors ${
                    isProcessingPayment
                      ? 'cursor-not-allowed border-border-subtle bg-surface-subtle text-text-secondary'
                      : isSelected
                        ? 'cursor-pointer border-2 border-action-primary bg-surface-tint'
                        : 'cursor-pointer border-border-subtle bg-surface-card hover:border-border-control hover:bg-surface-tint/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={isSelected}
                    aria-required="true"
                    aria-invalid={Boolean(errors.paymentMethod)}
                    aria-describedby={errors.paymentMethod ? 'payment-method-error' : undefined}
                    onChange={() => {
                      updateOrder({ paymentMethod: option.id });
                      clearError('paymentMethod');
                    }}
                    className="mt-0.5 h-4 w-4 accent-action-primary"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-text-primary">{option.label}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        {PAYMENT_LOGOS[option.id].map((logo) => (
                          <img
                            key={logo.alt}
                            src={logo.src}
                            alt={logo.alt}
                            className="h-6 w-auto rounded border border-border-subtle bg-surface-card px-1.5 py-0.5 object-contain"
                          />
                        ))}
                        {isSelected && (
                          <span className="rounded-full bg-action-primary px-2 py-0.5 text-[11px] font-semibold text-text-on-dark">
                            Selected
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="mt-0.5 block text-xs text-text-secondary">
                      {option.subtitle}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        {selectedPayment && (
          <div className="mt-5 rounded-xl border border-border-subtle bg-surface-subtle p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-text-primary">
              <Info className="h-4 w-4 text-action-primary" aria-hidden="true" />
              <span>How to pay with {selectedPayment.label}</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-sm text-text-secondary">
              {selectedPayment.instructions.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-action-primary"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-text-secondary">
              Demo Prototype Notice: No real payment or charge will be processed.
            </p>
          </div>
        )}

        {errors.paymentMethod && (
          <p
            id="payment-method-error"
            role="alert"
            className="mt-4 flex items-center gap-1.5 text-sm font-medium text-status-error-text"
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
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-status-success-bg text-status-success-text">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1
        ref={stepHeadingRef}
        tabIndex={-1}
        className="mt-4 font-heading text-2xl font-bold tracking-tight text-text-primary focus:outline-none sm:text-[28px]"
      >
        Request received
      </h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Your request for a{' '}
        <span className="font-semibold text-text-primary">
          {confirmedCert?.name ?? 'PSA certificate'}
        </span>{' '}
        has been submitted.
      </p>

      {submittedOrder && (
        <>
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface-subtle p-5 text-left">
            <div className="border-b border-border-subtle pb-3 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Reference / Transaction ID
              </p>
              <p className="mt-1 select-all font-mono text-xl font-bold text-action-primary">
                {submittedOrder.referenceNumber}
              </p>
            </div>

            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-text-secondary">Estimated Delivery / Release</dt>
                <dd className="mt-0.5 font-semibold text-text-primary">
                  {submittedOrder.estimatedDelivery}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Payment Method</dt>
                <dd className="mt-0.5 font-semibold text-text-primary">
                  {confirmedPayment?.label ?? submittedOrder.paymentMethod}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Email</dt>
                <dd className="mt-0.5 font-semibold text-text-primary">
                  {submittedOrder.contactEmail}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-text-secondary">Mobile No.</dt>
                <dd className="mt-0.5 font-semibold text-text-primary">
                  {submittedOrder.contactMobile}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-border-subtle pt-3 sm:col-span-2">
                <dt className="text-sm font-semibold text-text-secondary">Amount Paid</dt>
                <dd className="font-heading text-lg font-bold text-status-success-text">
                  ₱{submittedOrder.totalAmount}.00
                </dd>
              </div>
            </dl>

            {submittedOrder.paymentMethod === 'otc_cash' && (
              <div className="mt-4 rounded-lg border border-amber-300 bg-status-warning-bg p-3 text-xs text-status-warning-text">
                <strong>Over-the-Counter Example (Demo Only):</strong> In a live order, you would
                present Reference ID{' '}
                <span className="font-mono font-bold">{submittedOrder.referenceNumber}</span> at
                7-Eleven (CLiQQ), Palawan Pawnshop, Bayad Center, or a Dragonpay OTC partner within
                48 hours.{' '}
                <strong>
                  Do not take this demo Reference Number to any payment partner or make any real
                  payment.
                </strong>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/track?ref=${encodeURIComponent(submittedOrder.referenceNumber)}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-action-primary px-5 py-2.5 text-sm font-semibold text-text-on-dark transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Track this request</span>
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-border-control bg-surface-card px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-tint"
            >
              Return to Home
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
